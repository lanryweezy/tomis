import { NextRequest, NextResponse } from 'next/server';
import {
  buildAccountWelcomeEmail,
  buildAdminOrderAlertEmail,
  buildCampaignDropEmail,
  buildNewsletterWelcomeEmail,
  buildOrderConfirmationEmail,
  buildShippingNotificationEmail,
  sendResendEmail,
} from '@/lib/email';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const {
      type,
      to,
      orderNumber,
      customerName,
      items,
      subtotal,
      shipping,
      discount,
      total,
      paymentMethod,
      paymentStatus,
      paymentReference,
      channel,
      shippingAddress,
      estimatedDays,
      trackingNumber,
      carrier,
      estimatedDelivery,
      firstName,
      headline,
      intro,
      promoCode,
      featuredSlugs,
      ctaLabel,
      ctaUrl,
    } = body;

    if (typeof to !== 'string' || !EMAIL_RE.test(to.trim())) {
      return NextResponse.json({ error: 'A valid recipient email address is required.' }, { status: 400 });
    }

    let subject = '';
    let html = '';
    let dedupeKey: string | undefined;

    switch (type) {
      case 'newsletter_welcome': {
        const tpl = buildNewsletterWelcomeEmail({ firstName });
        subject = tpl.subject;
        html = tpl.html;
        dedupeKey = `newsletter:${to.trim().toLowerCase()}`;
        break;
      }
      case 'account_welcome': {
        const tpl = buildAccountWelcomeEmail({ customerName: customerName || firstName });
        subject = tpl.subject;
        html = tpl.html;
        dedupeKey = `account_welcome:${to.trim().toLowerCase()}`;
        break;
      }
      case 'order_confirmation': {
        const tpl = buildOrderConfirmationEmail({
          orderNumber: String(orderNumber || `TOM-${Date.now().toString(36).toUpperCase().slice(-6)}`),
          customerName: String(customerName || 'Valued Client'),
          items: Array.isArray(items) ? items : [],
          subtotal: typeof subtotal === 'number' ? subtotal : undefined,
          shipping: typeof shipping === 'number' ? shipping : undefined,
          discount: typeof discount === 'number' ? discount : undefined,
          total: Number(total || 0),
          paymentMethod,
          paymentStatus: paymentStatus || 'paid',
          paymentReference,
          channel,
          shippingAddress,
          estimatedDays,
        });
        subject = tpl.subject;
        html = tpl.html;
        if (orderNumber) dedupeKey = `order_confirmation:${orderNumber}`;
        break;
      }
      case 'shipping_notification': {
        const tpl = buildShippingNotificationEmail({
          orderNumber: String(orderNumber || ''),
          customerName: String(customerName || 'Valued Client'),
          trackingNumber: String(trackingNumber || 'Pending'),
          carrier: String(carrier || 'TOMIS Express Courier'),
          estimatedDelivery: String(estimatedDelivery || '1-2 working days'),
        });
        subject = tpl.subject;
        html = tpl.html;
        break;
      }
      case 'campaign_drop': {
        const tpl = buildCampaignDropEmail({
          headline,
          intro,
          promoCode,
          featuredSlugs: Array.isArray(featuredSlugs) ? featuredSlugs : undefined,
          ctaLabel,
          ctaUrl,
        });
        subject = tpl.subject;
        html = tpl.html;
        break;
      }
      case 'admin_alert': {
        const tpl = buildAdminOrderAlertEmail({
          orderNumber: String(orderNumber || ''),
          customerName: String(customerName || 'Valued Client'),
          customerEmail: String(body.customerEmail || to),
          phone: body.phone,
          total: Number(total || 0),
          paymentMethod: String(paymentMethod || 'Online'),
          paymentStatus: String(paymentStatus || 'paid'),
          items: Array.isArray(items) ? items : [],
          shippingAddress,
        });
        subject = tpl.subject;
        html = tpl.html;
        break;
      }
      default:
        return NextResponse.json(
          {
            error:
              'Invalid email type. Supported types: newsletter_welcome, account_welcome, order_confirmation, shipping_notification, campaign_drop, admin_alert.',
          },
          { status: 400 }
        );
    }

    const result = await sendResendEmail({
      to: to.trim(),
      subject,
      html,
      dedupeKey,
    });

    if (!result.sent && result.skipped) {
      return NextResponse.json(
        { error: 'Transactional email is not configured on this server (missing RESEND_API_KEY).' },
        { status: 503 }
      );
    }

    if (!result.sent) {
      return NextResponse.json({ error: result.error || 'Failed to send email via Resend.' }, { status: 502 });
    }

    return NextResponse.json({ status: 'sent', id: result.id, skipped: Boolean(result.skipped) });
  } catch (error) {
    console.error('Email API error:', error);
    return NextResponse.json({ error: 'Failed to send email' }, { status: 500 });
  }
}
