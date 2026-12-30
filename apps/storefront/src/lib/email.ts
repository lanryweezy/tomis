import { products, formatPrice } from '@/data/products';

const RESEND_API_URL = 'https://api.resend.com/emails';
const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://tomis.fit';
const DEFAULT_FROM = process.env.RESEND_FROM_EMAIL || 'TOMIS <hello@tomis.fit>';
const DEFAULT_REPLY_TO = process.env.TOMIS_REPLY_TO_EMAIL || 'hello@tomis.ng';
const ADMIN_EMAIL = process.env.TOMIS_ADMIN_EMAIL || 'hello@tomis.ng';

// Prevent duplicate emails when both client verify & webhook fire for the same order
const sentDedupe = new Map<string, number>();

function isDuplicateEvent(key?: string, ttlMs = 10 * 60 * 1000): boolean {
  if (!key) return false;
  const now = Date.now();
  const prev = sentDedupe.get(key);
  if (prev && now - prev < ttlMs) return true;
  sentDedupe.set(key, now);
  if (sentDedupe.size > 500) {
    for (const [k, ts] of sentDedupe.entries()) {
      if (now - ts > ttlMs) sentDedupe.delete(k);
    }
  }
  return false;
}

function escapeHtml(value: unknown): string {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export interface EmailSendResult {
  sent: boolean;
  skipped?: boolean;
  id?: string;
  error?: string;
}

export interface EmailOrderItem {
  name: string;
  color?: string;
  size?: string;
  quantity: number;
  price: number;
  image?: string;
  slug?: string;
}

export interface EmailShippingAddress {
  firstName?: string;
  lastName?: string;
  address1?: string;
  address2?: string;
  city?: string;
  state?: string;
  country?: string;
  phone?: string;
}

export async function sendResendEmail(params: {
  to: string | string[];
  subject: string;
  html: string;
  text?: string;
  from?: string;
  replyTo?: string;
  dedupeKey?: string;
}): Promise<EmailSendResult> {
  const apiKey = process.env.RESEND_API_KEY || '';
  if (!apiKey) {
    console.warn('[TOMIS Email] RESEND_API_KEY is not configured; skipping email:', params.subject);
    return { sent: false, skipped: true, error: 'RESEND_API_KEY is not configured.' };
  }

  if (isDuplicateEvent(params.dedupeKey)) {
    return { sent: true, skipped: true };
  }

  const recipients = (Array.isArray(params.to) ? params.to : [params.to])
    .map(email => email.trim())
    .filter(Boolean);

  if (recipients.length === 0) {
    return { sent: false, error: 'No recipient email provided.' };
  }

  try {
    const response = await fetch(RESEND_API_URL, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: params.from || DEFAULT_FROM,
        to: recipients,
        reply_to: params.replyTo || DEFAULT_REPLY_TO,
        subject: params.subject,
        html: params.html,
        text: params.text,
      }),
    });

    const data = await response.json().catch(() => ({}));
    if (!response.ok) {
      const msg = typeof data?.message === 'string' ? data.message : `Resend HTTP ${response.status}`;
      console.error('[TOMIS Email] Resend send failed:', msg);
      return { sent: false, error: msg };
    }

    return { sent: true, id: data?.id };
  } catch (error) {
    const msg = error instanceof Error ? error.message : 'Network error sending email';
    console.error('[TOMIS Email] Resend exception:', msg);
    return { sent: false, error: msg };
  }
}

function getShirtShowcaseCards(slugs: string[]) {
  const picked = slugs
    .map(slug => products.find(p => p.slug === slug))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const fallback = picked.length > 0 ? picked : products.slice(0, 3);
  const colWidth = `${Math.floor(100 / fallback.length)}%`;

  return `
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin: 24px 0 8px;">
      <tr>
        ${fallback
          .map(product => {
            const variant = product.variants[0];
            const imgSrc = variant?.images[0]?.src || '/images/products/black-front.jpg';
            const absImg = imgSrc.startsWith('http') ? imgSrc : `${SITE_URL}${imgSrc}`;
            const productUrl = `${SITE_URL}/products/${product.slug}`;
            return `
              <td width="${colWidth}" valign="top" style="padding: 6px;">
                <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border: 1px solid #E7E2D8; background-color: #FFFFFF;">
                  <tr>
                    <td style="padding: 0;">
                      <a href="${productUrl}" style="display: block; text-decoration: none;">
                        <img src="${absImg}" alt="${escapeHtml(product.name)} in ${escapeHtml(variant?.color || '')}" width="168" style="display: block; width: 100%; height: auto; border: 0;" />
                      </a>
                    </td>
                  </tr>
                  <tr>
                    <td style="padding: 12px 10px 14px; text-align: center;">
                      <div style="font-size: 11px; letter-spacing: 0.14em; text-transform: uppercase; color: #6B7280; margin-bottom: 4px;">
                        ${escapeHtml(variant?.color || 'Signature')}
                      </div>
                      <div style="font-family: Georgia, 'Times New Roman', serif; font-size: 14px; color: #0B1633; margin-bottom: 6px;">
                        Half-Collar Shirt
                      </div>
                      <div style="font-size: 13px; font-weight: 600; color: #0B1633; margin-bottom: 10px;">
                        ${escapeHtml(formatPrice(variant?.price || 28000))}
                      </div>
                      <a href="${productUrl}" style="display: inline-block; padding: 7px 14px; background-color: #0B1633; color: #FFFFFF; font-size: 10px; font-weight: 600; letter-spacing: 0.14em; text-transform: uppercase; text-decoration: none;">
                        Shop Look
                      </a>
                    </td>
                  </tr>
                </table>
              </td>
            `;
          })
          .join('')}
      </tr>
    </table>
  `;
}

function renderEmailShell(params: { preheader: string; badgeText: string; badgeBg?: string; bodyHtml: string }) {
  const badgeBg = params.badgeBg || '#0B1633';
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>TOMIS</title>
</head>
<body style="margin: 0; padding: 0; background-color: #F4F1EC; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; color: #111827;">
  <div style="display: none; max-height: 0; overflow: hidden; opacity: 0; mso-hide: all;">
    ${escapeHtml(params.preheader)}
  </div>
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color: #F4F1EC; padding: 28px 12px;">
    <tr>
      <td align="center">
        <table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" style="max-width: 600px; width: 100%; background-color: #FFFFFF; border: 1px solid #E5E0D5;">
          <!-- Luxury Midnight Navy Header -->
          <tr>
            <td align="center" style="background-color: #0B1633; padding: 30px 24px 26px; border-bottom: 2px solid #E8DFD1;">
              <a href="${SITE_URL}" style="text-decoration: none; font-family: Georgia, 'Times New Roman', serif; font-style: italic; font-size: 32px; color: #FFFFFF; letter-spacing: 0.04em;">
                Tomis
              </a>
              <div style="margin-top: 8px; font-size: 10px; letter-spacing: 0.24em; text-transform: uppercase; color: #E8DFD1;">
                THE SIGNATURE HALF-COLLAR SHIRT · LAGOS
              </div>
            </td>
          </tr>

          <!-- Status / Occasion Strip -->
          <tr>
            <td align="center" style="background-color: ${badgeBg}; padding: 11px 20px;">
              <span style="font-size: 11px; font-weight: 600; letter-spacing: 0.18em; text-transform: uppercase; color: #FFFFFF;">
                ${escapeHtml(params.badgeText)}
              </span>
            </td>
          </tr>

          <!-- Main Body -->
          <tr>
            <td style="padding: 36px 32px 32px;">
              ${params.bodyHtml}
            </td>
          </tr>

          <!-- Concierge & Brand Footer -->
          <tr>
            <td style="background-color: #FAF8F4; border-top: 1px solid #E5E0D5; padding: 26px 32px; text-align: center;">
              <div style="font-size: 12px; color: #4B5563; line-height: 1.7; margin-bottom: 14px;">
                Need sizing help or order assistance? Our Lagos concierge replies fast on
                <a href="https://wa.me/2349033967809" style="color: #0B1633; font-weight: 600; text-decoration: underline;">WhatsApp (+234 903 396 7809)</a>
                or <a href="mailto:hello@tomis.ng" style="color: #0B1633; font-weight: 600; text-decoration: underline;">hello@tomis.ng</a>.
              </div>
              <table role="presentation" cellpadding="0" cellspacing="0" border="0" align="center" style="margin: 0 auto 14px;">
                <tr>
                  <td style="padding: 0 10px;"><a href="${SITE_URL}/shop" style="font-size: 11px; letter-spacing: 0.14em; text-transform: uppercase; color: #0B1633; text-decoration: none;">Shop All</a></td>
                  <td style="color: #D1D5DB;">·</td>
                  <td style="padding: 0 10px;"><a href="${SITE_URL}/new-in" style="font-size: 11px; letter-spacing: 0.14em; text-transform: uppercase; color: #0B1633; text-decoration: none;">New In</a></td>
                  <td style="color: #D1D5DB;">·</td>
                  <td style="padding: 0 10px;"><a href="${SITE_URL}/size-guide" style="font-size: 11px; letter-spacing: 0.14em; text-transform: uppercase; color: #0B1633; text-decoration: none;">Size Guide</a></td>
                  <td style="color: #D1D5DB;">·</td>
                  <td style="padding: 0 10px;"><a href="https://www.instagram.com/tomis_inc/" style="font-size: 11px; letter-spacing: 0.14em; text-transform: uppercase; color: #0B1633; text-decoration: none;">Instagram</a></td>
                </tr>
              </table>
              <div style="font-size: 11px; color: #9CA3AF;">
                TOMIS Menswear · Crafted in Lagos, Nigeria · <a href="${SITE_URL}" style="color: #6B7280; text-decoration: none;">tomis.fit</a>
              </div>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

export function buildNewsletterWelcomeEmail(params: { firstName?: string }) {
  const greeting = params.firstName ? `Welcome, ${escapeHtml(params.firstName)}.` : 'Welcome to TOMIS.';
  const heroImg = `${SITE_URL}/images/lifestyle/hero-olive-ikoyi.jpg`;

  const bodyHtml = `
    <div style="margin-bottom: 24px;">
      <a href="${SITE_URL}/shop" style="display: block; text-decoration: none;">
        <img src="${heroImg}" alt="TOMIS Half-Collar Shirt in Olive crafted in Lagos" width="536" style="display: block; width: 100%; height: auto; border: 0;" />
      </a>
    </div>

    <h1 style="margin: 0 0 14px; font-family: Georgia, 'Times New Roman', serif; font-size: 28px; font-weight: 400; color: #0B1633; line-height: 1.2;">
      ${greeting}
    </h1>
    <p style="margin: 0 0 16px; font-size: 15px; line-height: 1.75; color: #374151;">
      Thank you for subscribing to the TOMIS inner circle. You will be first to know when new colourways drop, receive styling notes from our Lagos atelier, and get early access to limited seasonal releases and free-delivery offers.
    </p>
    <p style="margin: 0 0 22px; font-size: 15px; line-height: 1.75; color: #374151;">
      Every TOMIS shirt is cut from breathable 140 GSM combed cotton with our unmistakable mandarin half-collar, tailored to move seamlessly from morning boardrooms to late-night dinners.
    </p>

    <!-- Welcome Privilege Box -->
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color: #0B1633; margin: 0 0 28px;">
      <tr>
        <td style="padding: 22px 24px; text-align: center;">
          <div style="font-size: 10px; letter-spacing: 0.22em; text-transform: uppercase; color: #E8DFD1; margin-bottom: 8px;">
            YOUR WELCOME PRIVILEGE · 10% OFF FIRST ORDER
          </div>
          <div style="font-family: Georgia, 'Times New Roman', serif; font-size: 26px; letter-spacing: 0.14em; color: #FFFFFF; margin-bottom: 8px;">
            TOMIS10
          </div>
          <div style="font-size: 12px; color: #D1D5DB;">
            Enter at checkout on tomis.fit · Plus free standard delivery on 2+ shirts (₦50,000+)
          </div>
        </td>
      </tr>
    </table>

    <div style="font-size: 11px; font-weight: 600; letter-spacing: 0.2em; text-transform: uppercase; color: #6B7280; text-align: center; margin-bottom: 6px;">
      SIGNATURE COLOURWAYS TO START YOUR ROTATION
    </div>
    <div style="font-family: Georgia, 'Times New Roman', serif; font-size: 22px; color: #0B1633; text-align: center; margin-bottom: 6px;">
      One Silhouette. 13 Moods.
    </div>

    ${getShirtShowcaseCards(['half-collar-shirt-black', 'half-collar-shirt-cream', 'half-collar-shirt-olive'])}

    <div style="text-align: center; margin-top: 26px;">
      <a href="${SITE_URL}/shop" style="display: inline-block; padding: 14px 30px; background-color: #0B1633; color: #FFFFFF; font-size: 12px; font-weight: 600; letter-spacing: 0.16em; text-transform: uppercase; text-decoration: none;">
        Explore All 13 Colourways →
      </a>
    </div>
  `;

  return {
    subject: 'Welcome to TOMIS. Your 10% privilege (TOMIS10) is inside',
    html: renderEmailShell({
      preheader: 'Thank you for subscribing to TOMIS. Enjoy 10% off your first half-collar shirt with code TOMIS10.',
      badgeText: 'WELCOME TO THE TOMIS LIST',
      badgeBg: '#16284F',
      bodyHtml,
    }),
  };
}

export function buildAccountWelcomeEmail(params: { customerName?: string }) {
  const firstName = (params.customerName || 'Friend').trim().split(/\s+/)[0];

  const bodyHtml = `
    <h1 style="margin: 0 0 14px; font-family: Georgia, 'Times New Roman', serif; font-size: 28px; font-weight: 400; color: #0B1633; line-height: 1.2;">
      Welcome to TOMIS, ${escapeHtml(firstName)}.
    </h1>
    <p style="margin: 0 0 18px; font-size: 15px; line-height: 1.75; color: #374151;">
      Your TOMIS member account is now active. You can now save favourite colourways to your Wishlist, track every Lagos and nationwide order in one place, and check out faster with your preferred shirt size.
    </p>

    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color: #FAF8F4; border: 1px solid #E5E0D5; margin: 0 0 24px;">
      <tr>
        <td style="padding: 18px 20px;">
          <div style="font-size: 11px; font-weight: 600; letter-spacing: 0.16em; text-transform: uppercase; color: #0B1633; margin-bottom: 10px;">
            MEMBER BENEFITS UNLOCKED
          </div>
          <div style="font-size: 14px; color: #374151; line-height: 1.8;">
            • <strong>10% off your first order</strong> with promo code <strong>TOMIS10</strong><br />
            • <strong>Free standard delivery</strong> in Lagos & nationwide on orders ₦50,000+<br />
            • <strong>14-day complimentary size exchanges</strong> on unworn shirts
          </div>
        </td>
      </tr>
    </table>

    <div style="font-size: 11px; font-weight: 600; letter-spacing: 0.2em; text-transform: uppercase; color: #6B7280; text-align: center; margin-bottom: 4px;">
      MOST LOVED BY TOMIS MEMBERS
    </div>

    ${getShirtShowcaseCards(['half-collar-shirt-black', 'half-collar-shirt-navy', 'half-collar-shirt-cream'])}

    <div style="text-align: center; margin-top: 26px;">
      <a href="${SITE_URL}/shop" style="display: inline-block; padding: 14px 30px; background-color: #0B1633; color: #FFFFFF; font-size: 12px; font-weight: 600; letter-spacing: 0.16em; text-transform: uppercase; text-decoration: none;">
        Shop The Collection →
      </a>
    </div>
  `;

  return {
    subject: `Welcome to TOMIS, ${firstName}. Your account is ready`,
    html: renderEmailShell({
      preheader: 'Your TOMIS member account is live. Enjoy 10% off with TOMIS10 and faster Lagos & nationwide checkout.',
      badgeText: 'NEW MEMBER WELCOME',
      badgeBg: '#0B1633',
      bodyHtml,
    }),
  };
}

export function buildOrderConfirmationEmail(params: {
  orderNumber: string;
  customerName: string;
  items: EmailOrderItem[];
  subtotal?: number;
  shipping?: number;
  discount?: number;
  total: number;
  paymentMethod?: string;
  paymentStatus?: 'paid' | 'pending' | 'pay-on-delivery';
  paymentReference?: string;
  channel?: string;
  shippingAddress?: EmailShippingAddress;
  estimatedDays?: string;
}) {
  const isPaid = params.paymentStatus === 'paid';
  const badgeText = isPaid
    ? 'PAYMENT CONFIRMED · ORDER IN PREPARATION'
    : 'ORDER CONFIRMED · PAY ON DELIVERY';
  const badgeBg = isPaid ? '#047857' : '#0B1633';

  const resolvedItems = params.items.length > 0 ? params.items : [];
  const itemRows = resolvedItems
    .map(item => {
      const matched = products.find(
        p =>
          p.slug === item.slug ||
          p.variants.some(v => v.color.toLowerCase() === (item.color || '').toLowerCase())
      );
      const rawImg = item.image || matched?.variants[0]?.images[0]?.src || '/images/products/black-front.jpg';
      const absImg = rawImg.startsWith('http') ? rawImg : `${SITE_URL}${rawImg}`;
      const lineTotal = item.price * item.quantity;
      const metaParts = [item.color, item.size ? `Size ${item.size}` : '', `Qty ${item.quantity}`].filter(Boolean);

      return `
        <tr>
          <td width="68" valign="top" style="padding: 14px 12px 14px 0; border-bottom: 1px solid #ECE8DF;">
            <img src="${absImg}" alt="${escapeHtml(item.name)}" width="64" style="display: block; width: 64px; height: auto; border: 1px solid #E5E0D5;" />
          </td>
          <td valign="middle" style="padding: 14px 8px 14px 0; border-bottom: 1px solid #ECE8DF;">
            <div style="font-size: 14px; font-weight: 600; color: #0B1633; margin-bottom: 4px;">
              ${escapeHtml(item.name)}
            </div>
            <div style="font-size: 12px; color: #6B7280;">
              ${escapeHtml(metaParts.join(' · '))}
            </div>
          </td>
          <td align="right" valign="middle" style="padding: 14px 0; border-bottom: 1px solid #ECE8DF; font-size: 14px; font-weight: 600; color: #0B1633; white-space: nowrap;">
            ${escapeHtml(formatPrice(lineTotal))}
          </td>
        </tr>
      `;
    })
    .join('');

  const subtotalVal =
    typeof params.subtotal === 'number'
      ? params.subtotal
      : resolvedItems.reduce((sum, i) => sum + i.price * i.quantity, 0) || params.total;
  const shippingVal = typeof params.shipping === 'number' ? params.shipping : 0;
  const discountVal = typeof params.discount === 'number' ? params.discount : 0;

  const addr = params.shippingAddress;
  const addressHtml = addr
    ? `
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color: #FAF8F4; border: 1px solid #E5E0D5; margin: 24px 0;">
        <tr>
          <td style="padding: 18px 20px;">
            <div style="font-size: 10px; font-weight: 600; letter-spacing: 0.18em; text-transform: uppercase; color: #6B7280; margin-bottom: 8px;">
              DELIVERY DETAILS
            </div>
            <div style="font-size: 14px; color: #111827; line-height: 1.65;">
              <strong>${escapeHtml([addr.firstName, addr.lastName].filter(Boolean).join(' ') || params.customerName)}</strong><br />
              ${escapeHtml(addr.address1 || '')}${addr.address2 ? `, ${escapeHtml(addr.address2)}` : ''}<br />
              ${escapeHtml([addr.city, addr.state, addr.country || 'Nigeria'].filter(Boolean).join(', '))}
              ${addr.phone ? `<br />${escapeHtml(addr.phone)}` : ''}
            </div>
          </td>
        </tr>
      </table>
    `
    : '';

  const bodyHtml = `
    <h1 style="margin: 0 0 12px; font-family: Georgia, 'Times New Roman', serif; font-size: 27px; font-weight: 400; color: #0B1633;">
      Thank you for your order, ${escapeHtml(params.customerName)}.
    </h1>
    <p style="margin: 0 0 22px; font-size: 15px; line-height: 1.75; color: #374151;">
      ${
        isPaid
          ? 'Your payment has been received and verified. Our Lagos atelier is preparing your TOMIS order for dispatch.'
          : 'Your order is confirmed. Have your cash or transfer ready when our Lagos courier arrives.'
      }
    </p>

    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color: #FAF8F4; border: 1px solid #E5E0D5; margin-bottom: 22px;">
      <tr>
        <td style="padding: 16px 20px;">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
            <tr>
              <td style="font-size: 12px; color: #6B7280; padding-bottom: 6px;">Order Number</td>
              <td align="right" style="font-size: 13px; font-weight: 700; color: #0B1633; padding-bottom: 6px;">${escapeHtml(params.orderNumber)}</td>
            </tr>
            <tr>
              <td style="font-size: 12px; color: #6B7280; padding-bottom: 6px;">Payment Method</td>
              <td align="right" style="font-size: 13px; font-weight: 600; color: #0B1633; padding-bottom: 6px;">${escapeHtml(params.paymentMethod || (isPaid ? 'Online Payment' : 'Pay on Delivery'))}${params.channel ? ` (${escapeHtml(params.channel)})` : ''}</td>
            </tr>
            ${
              params.paymentReference
                ? `<tr>
                    <td style="font-size: 12px; color: #6B7280; padding-bottom: 6px;">Transaction Ref</td>
                    <td align="right" style="font-size: 12px; font-family: monospace; color: #374151; padding-bottom: 6px;">${escapeHtml(params.paymentReference)}</td>
                  </tr>`
                : ''
            }
            <tr>
              <td style="font-size: 12px; color: #6B7280;">Estimated Delivery</td>
              <td align="right" style="font-size: 13px; font-weight: 600; color: #047857;">${escapeHtml(params.estimatedDays || '1-2 working days (Lagos) / 2-5 days nationwide')}</td>
            </tr>
          </table>
        </td>
      </tr>
    </table>

    ${
      itemRows
        ? `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-bottom: 18px;">
            ${itemRows}
          </table>`
        : ''
    }

    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="padding-top: 8px;">
      <tr>
        <td style="font-size: 13px; color: #6B7280; padding: 4px 0;">Subtotal</td>
        <td align="right" style="font-size: 13px; color: #111827; padding: 4px 0;">${escapeHtml(formatPrice(subtotalVal))}</td>
      </tr>
      <tr>
        <td style="font-size: 13px; color: #6B7280; padding: 4px 0;">Shipping</td>
        <td align="right" style="font-size: 13px; color: ${shippingVal === 0 ? '#047857' : '#111827'}; font-weight: ${shippingVal === 0 ? '600' : '400'}; padding: 4px 0;">${shippingVal === 0 ? 'FREE' : escapeHtml(formatPrice(shippingVal))}</td>
      </tr>
      ${
        discountVal > 0
          ? `<tr>
              <td style="font-size: 13px; color: #047857; padding: 4px 0;">Discount</td>
              <td align="right" style="font-size: 13px; color: #047857; font-weight: 600; padding: 4px 0;">-${escapeHtml(formatPrice(discountVal))}</td>
            </tr>`
          : ''
      }
      <tr>
        <td style="font-size: 16px; font-weight: 700; color: #0B1633; padding: 14px 0 0; border-top: 2px solid #0B1633;">
          ${isPaid ? 'Total Paid' : 'Total Due on Delivery'}
        </td>
        <td align="right" style="font-size: 18px; font-weight: 700; color: #0B1633; padding: 14px 0 0; border-top: 2px solid #0B1633;">
          ${escapeHtml(formatPrice(params.total))}
        </td>
      </tr>
    </table>

    ${addressHtml}

    <div style="text-align: center; margin-top: 24px;">
      <a href="${SITE_URL}/account" style="display: inline-block; padding: 13px 28px; background-color: #0B1633; color: #FFFFFF; font-size: 12px; font-weight: 600; letter-spacing: 0.16em; text-transform: uppercase; text-decoration: none;">
        View My Order →
      </a>
    </div>
  `;

  return {
    subject: isPaid
      ? `Payment Confirmed · TOMIS Order ${params.orderNumber}`
      : `Order Confirmed · TOMIS Order ${params.orderNumber}`,
    html: renderEmailShell({
      preheader: `Your TOMIS order ${params.orderNumber} (${formatPrice(params.total)}) is confirmed.`,
      badgeText,
      badgeBg,
      bodyHtml,
    }),
  };
}

export function buildAdminOrderAlertEmail(params: {
  orderNumber: string;
  customerName: string;
  customerEmail: string;
  phone?: string;
  total: number;
  paymentMethod: string;
  paymentStatus: string;
  items: EmailOrderItem[];
  shippingAddress?: EmailShippingAddress;
}) {
  const itemLines = params.items
    .map(
      i =>
        `<li><strong>${escapeHtml(i.name)}</strong> (${escapeHtml(i.color || 'Standard')}, Size ${escapeHtml(i.size || 'M')}) × ${i.quantity} = ${escapeHtml(formatPrice(i.price * i.quantity))}</li>`
    )
    .join('');

  const addr = params.shippingAddress;
  const bodyHtml = `
    <h1 style="margin: 0 0 12px; font-family: Georgia, 'Times New Roman', serif; font-size: 24px; color: #0B1633;">
      New TOMIS Order: ${escapeHtml(params.orderNumber)}
    </h1>
    <p style="margin: 0 0 16px; font-size: 14px; color: #374151;">
      <strong>Amount:</strong> ${escapeHtml(formatPrice(params.total))}<br />
      <strong>Status:</strong> ${escapeHtml(params.paymentStatus.toUpperCase())}<br />
      <strong>Method:</strong> ${escapeHtml(params.paymentMethod)}<br />
      <strong>Customer:</strong> ${escapeHtml(params.customerName)} (${escapeHtml(params.customerEmail)})<br />
      <strong>Phone:</strong> ${escapeHtml(params.phone || addr?.phone || 'N/A')}
    </p>
    ${itemLines ? `<ul style="font-size: 14px; color: #111827; line-height: 1.7; padding-left: 20px;">${itemLines}</ul>` : ''}
    ${
      addr
        ? `<p style="font-size: 14px; color: #374151; background: #FAF8F4; padding: 14px; border: 1px solid #E5E0D5;">
            <strong>Ship to:</strong> ${escapeHtml(addr.address1 || '')}, ${escapeHtml([addr.city, addr.state].filter(Boolean).join(', '))}
          </p>`
        : ''
    }
  `;

  return {
    subject: `[New TOMIS Order] ${params.orderNumber} · ${formatPrice(params.total)} (${params.paymentStatus})`,
    html: renderEmailShell({
      preheader: `New order ${params.orderNumber} for ${formatPrice(params.total)} from ${params.customerName}`,
      badgeText: `NEW ORDER ALERT · ${params.paymentStatus.toUpperCase()}`,
      badgeBg: '#047857',
      bodyHtml,
    }),
  };
}

export function buildShippingNotificationEmail(params: {
  orderNumber: string;
  customerName: string;
  trackingNumber: string;
  carrier: string;
  estimatedDelivery: string;
}) {
  const bodyHtml = `
    <h1 style="margin: 0 0 12px; font-family: Georgia, 'Times New Roman', serif; font-size: 27px; font-weight: 400; color: #0B1633;">
      Your TOMIS shirt is on the way, ${escapeHtml(params.customerName)}.
    </h1>
    <p style="margin: 0 0 22px; font-size: 15px; line-height: 1.75; color: #374151;">
      Great news. Your order has left our Lagos atelier and is now with our courier partner.
    </p>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color: #FAF8F4; border: 1px solid #E5E0D5; margin-bottom: 24px;">
      <tr>
        <td style="padding: 18px 20px; font-size: 14px; line-height: 1.8; color: #111827;">
          <strong>Order:</strong> ${escapeHtml(params.orderNumber)}<br />
          <strong>Carrier:</strong> ${escapeHtml(params.carrier)}<br />
          <strong>Tracking Code:</strong> ${escapeHtml(params.trackingNumber)}<br />
          <strong>Estimated Delivery:</strong> ${escapeHtml(params.estimatedDelivery)}
        </td>
      </tr>
    </table>
    <div style="text-align: center;">
      <a href="${SITE_URL}/account" style="display: inline-block; padding: 13px 28px; background-color: #0B1633; color: #FFFFFF; font-size: 12px; font-weight: 600; letter-spacing: 0.16em; text-transform: uppercase; text-decoration: none;">
        View Order Details →
      </a>
    </div>
  `;

  return {
    subject: `Dispatched · TOMIS Order ${params.orderNumber} is on the way`,
    html: renderEmailShell({
      preheader: `Order ${params.orderNumber} has shipped via ${params.carrier}.`,
      badgeText: 'ORDER DISPATCHED',
      badgeBg: '#1647B8',
      bodyHtml,
    }),
  };
}

export function buildCampaignDropEmail(params: {
  headline?: string;
  intro?: string;
  promoCode?: string;
  featuredSlugs?: string[];
  ctaLabel?: string;
  ctaUrl?: string;
}) {
  const headline = params.headline || 'The Signature Rotation. 13 Colourways Ready Now.';
  const intro =
    params.intro ||
    'Fresh from our Lagos atelier: breathable 140 GSM combed cotton mandarin half-collar shirts tailored for effortless Nigerian weather, boardrooms, and evening plans.';
  const slugs =
    params.featuredSlugs && params.featuredSlugs.length > 0
      ? params.featuredSlugs
      : ['half-collar-shirt-olive', 'half-collar-shirt-black', 'half-collar-shirt-cream'];

  const bodyHtml = `
    <div style="margin-bottom: 24px;">
      <a href="${escapeHtml(params.ctaUrl || `${SITE_URL}/shop`)}" style="display: block; text-decoration: none;">
        <img src="${SITE_URL}/og-image.jpg" alt="TOMIS New Drop" width="536" style="display: block; width: 100%; height: auto; border: 0;" />
      </a>
    </div>
    <h1 style="margin: 0 0 14px; font-family: Georgia, 'Times New Roman', serif; font-size: 28px; font-weight: 400; color: #0B1633; line-height: 1.2;">
      ${escapeHtml(headline)}
    </h1>
    <p style="margin: 0 0 20px; font-size: 15px; line-height: 1.75; color: #374151;">
      ${escapeHtml(intro)}
    </p>
    ${
      params.promoCode
        ? `<div style="background-color: #0B1633; color: #FFFFFF; padding: 14px 20px; text-align: center; margin-bottom: 22px; font-size: 13px; letter-spacing: 0.1em;">
            USE CODE <strong style="color: #E8DFD1; letter-spacing: 0.16em;">${escapeHtml(params.promoCode)}</strong> AT CHECKOUT
          </div>`
        : ''
    }
    ${getShirtShowcaseCards(slugs)}
    <div style="text-align: center; margin-top: 26px;">
      <a href="${escapeHtml(params.ctaUrl || `${SITE_URL}/shop`)}" style="display: inline-block; padding: 14px 30px; background-color: #0B1633; color: #FFFFFF; font-size: 12px; font-weight: 600; letter-spacing: 0.16em; text-transform: uppercase; text-decoration: none;">
        ${escapeHtml(params.ctaLabel || 'Shop The Drop →')}
      </a>
    </div>
  `;

  return {
    subject: headline,
    html: renderEmailShell({
      preheader: intro,
      badgeText: 'TOMIS NEW ARRIVALS & EDITORIAL',
      badgeBg: '#0B1633',
      bodyHtml,
    }),
  };
}

/**
 * Fetches stored order details from Supabase Postgres (if present) and sends both
 * the customer Payment Confirmed receipt + Admin Order Alert email.
 */
export async function sendVerifiedTransactionEmails(params: {
  orderNumber?: string;
  customerEmail?: string;
  customerName?: string;
  amount: number;
  provider: 'Flutterwave' | 'Paystack';
  reference: string;
  channel?: string;
}) {
  let email = params.customerEmail || '';
  let customerName = params.customerName || 'Valued Client';
  let items: EmailOrderItem[] = [];
  let subtotal: number | undefined;
  let shipping: number | undefined;
  let discount: number | undefined;
  let shippingAddress: EmailShippingAddress | undefined;
  let phone: string | undefined;

  const hasDb = Boolean(process.env.DATABASE_URL || process.env.POSTGRES_URL || process.env.POSTGRES_PRISMA_URL);
  if (hasDb && params.orderNumber) {
    try {
      const { db, orders, ensureDatabaseSchema } = await import('@tomis/database');
      const { eq } = await import('drizzle-orm');
      await ensureDatabaseSchema();
      const [row] = await db
        .select()
        .from(orders)
        .where(eq(orders.orderNumber, params.orderNumber))
        .limit(1);

      if (row) {
        if (!email && row.email) email = row.email;
        phone = row.phone || undefined;
        subtotal = row.subtotal;
        shipping = row.shippingCost ?? 0;
        discount = row.discount ?? 0;
        if (row.shippingAddress) {
          shippingAddress = row.shippingAddress;
          const fullName = [row.shippingAddress.firstName, row.shippingAddress.lastName].filter(Boolean).join(' ');
          if (fullName) customerName = fullName;
        }
        if (row.notes) {
          try {
            const parsed = JSON.parse(row.notes) as { items?: Array<Record<string, unknown>> };
            if (Array.isArray(parsed.items)) {
              items = parsed.items.map(i => ({
                name: String(i.productName || 'Half-Collar Shirt'),
                color: i.variantColor ? String(i.variantColor) : undefined,
                size: i.size ? String(i.size) : undefined,
                quantity: Number(i.quantity || 1),
                price: Number(i.price || 28000),
              }));
            }
          } catch {
            // ignore unparseable notes
          }
        }
      }
    } catch (err) {
      console.warn('[TOMIS Email] Could not hydrate order from DB for email:', err);
    }
  }

  const resolvedOrderNumber = params.orderNumber || params.reference;
  const dedupeKey = `paid:${resolvedOrderNumber}`;

  const tasks: Promise<EmailSendResult>[] = [];

  if (email) {
    const customerTpl = buildOrderConfirmationEmail({
      orderNumber: resolvedOrderNumber,
      customerName,
      items,
      subtotal,
      shipping,
      discount,
      total: params.amount,
      paymentMethod: params.provider,
      paymentStatus: 'paid',
      paymentReference: params.reference,
      channel: params.channel,
      shippingAddress,
    });
    tasks.push(
      sendResendEmail({
        to: email,
        subject: customerTpl.subject,
        html: customerTpl.html,
        dedupeKey,
      })
    );
  }

  if (ADMIN_EMAIL && ADMIN_EMAIL !== email) {
    const adminTpl = buildAdminOrderAlertEmail({
      orderNumber: resolvedOrderNumber,
      customerName,
      customerEmail: email || 'unknown',
      phone,
      total: params.amount,
      paymentMethod: params.provider,
      paymentStatus: 'paid',
      items,
      shippingAddress,
    });
    tasks.push(
      sendResendEmail({
        to: ADMIN_EMAIL,
        subject: adminTpl.subject,
        html: adminTpl.html,
        dedupeKey: `admin:${dedupeKey}`,
      })
    );
  }

  return Promise.all(tasks);
}
