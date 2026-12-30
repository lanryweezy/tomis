import { NextRequest, NextResponse } from 'next/server';
import { buildNewsletterWelcomeEmail, sendResendEmail } from '@/lib/email';

interface Subscriber {
  id: string;
  email: string;
  firstName?: string;
  status: string;
  subscribedAt: string;
  unsubscribedAt?: string;
}

const memorySubscribers: Subscriber[] = [];
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function hasDatabaseUrl() {
  return Boolean(process.env.DATABASE_URL || process.env.POSTGRES_URL || process.env.POSTGRES_PRISMA_URL);
}

async function sendWelcomeEmail(email: string, firstName?: string) {
  const tpl = buildNewsletterWelcomeEmail({ firstName });
  return sendResendEmail({
    to: email,
    subject: tpl.subject,
    html: tpl.html,
    dedupeKey: `newsletter:${email}`,
  });
}

export async function GET() {
  if (hasDatabaseUrl()) {
    try {
      const { db, newsletterSubscribers, ensureDatabaseSchema } = await import('@tomis/database');
      await ensureDatabaseSchema();
      const rows = await db.select().from(newsletterSubscribers);
      const active = rows.filter(row => row.status === 'active');
      return NextResponse.json({
        subscribers: active,
        stats: {
          total: rows.length,
          active: active.length,
          unsubscribed: rows.length - active.length,
        },
        persisted: true,
      });
    } catch (error) {
      console.error('Newsletter DB read error:', error);
    }
  }

  const activeSubscribers: Subscriber[] = [];
  let activeCount = 0;
  let unsubscribedCount = 0;

  for (let i = 0; i < memorySubscribers.length; i++) {
    const sub = memorySubscribers[i];
    if (sub.status === 'active') {
      activeSubscribers.push(sub);
      activeCount++;
    } else if (sub.status === 'unsubscribed') {
      unsubscribedCount++;
    }
  }

  return NextResponse.json({
    subscribers: activeSubscribers,
    stats: { total: memorySubscribers.length, active: activeCount, unsubscribed: unsubscribedCount },
    persisted: false,
  });
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const rawEmail = typeof body?.email === 'string' ? body.email.trim().toLowerCase() : '';
    const firstName = typeof body?.firstName === 'string' ? body.firstName.trim() : undefined;

    if (!rawEmail || !EMAIL_RE.test(rawEmail)) {
      return NextResponse.json({ error: 'Please enter a valid email address.' }, { status: 400 });
    }

    if (hasDatabaseUrl()) {
      try {
        const { db, newsletterSubscribers, ensureDatabaseSchema } = await import('@tomis/database');
        const { eq } = await import('drizzle-orm');
        await ensureDatabaseSchema();

        const existingRows = await db
          .select()
          .from(newsletterSubscribers)
          .where(eq(newsletterSubscribers.email, rawEmail))
          .limit(1);

        if (existingRows.length > 0) {
          const existing = existingRows[0];
          if (existing.status === 'active') {
            return NextResponse.json({
              message: 'You are already subscribed to TOMIS updates. Check your inbox for code TOMIS10.',
              subscriber: existing,
              alreadySubscribed: true,
              persisted: true,
              emailSent: false,
            });
          }

          const [reactivated] = await db
            .update(newsletterSubscribers)
            .set({ status: 'active', unsubscribedAt: null, firstName: firstName || existing.firstName })
            .where(eq(newsletterSubscribers.id, existing.id))
            .returning();

          const emailRes = await sendWelcomeEmail(rawEmail, firstName || existing.firstName || undefined);
          return NextResponse.json({
            message: emailRes.sent
              ? 'Welcome back to TOMIS. Check your inbox for your welcome note and code TOMIS10.'
              : 'Welcome back to the TOMIS inner circle. Use code TOMIS10 for 10% off.',
            subscriber: reactivated,
            persisted: true,
            emailSent: emailRes.sent,
          });
        }

        const [created] = await db
          .insert(newsletterSubscribers)
          .values({
            email: rawEmail,
            firstName: firstName || null,
            status: 'active',
          })
          .returning();

        const emailRes = await sendWelcomeEmail(rawEmail, firstName);
        return NextResponse.json(
          {
            message: emailRes.sent
              ? 'Welcome to TOMIS. Check your inbox for your welcome email and code TOMIS10.'
              : 'Subscribed successfully. Use code TOMIS10 for 10% off your first order.',
            subscriber: created,
            persisted: true,
            emailSent: emailRes.sent,
          },
          { status: 201 }
        );
      } catch (error) {
        console.error('Newsletter DB write error:', error);
      }
    }

    const existing = memorySubscribers.find(s => s.email === rawEmail);
    if (existing) {
      if (existing.status === 'active') {
        return NextResponse.json({
          message: 'You are already subscribed to TOMIS updates.',
          subscriber: existing,
          alreadySubscribed: true,
          persisted: false,
          emailSent: false,
        });
      }
      existing.status = 'active';
      existing.unsubscribedAt = undefined;
      const emailRes = await sendWelcomeEmail(rawEmail, firstName || existing.firstName);
      return NextResponse.json({
        message: 'Welcome back to TOMIS. Check your inbox for your welcome note.',
        subscriber: existing,
        persisted: false,
        emailSent: emailRes.sent,
      });
    }

    const subscriber: Subscriber = {
      id: `sub-${Date.now()}`,
      email: rawEmail,
      firstName,
      status: 'active',
      subscribedAt: new Date().toISOString(),
    };
    memorySubscribers.push(subscriber);
    const emailRes = await sendWelcomeEmail(rawEmail, firstName);
    return NextResponse.json(
      {
        message: emailRes.sent
          ? 'Welcome to TOMIS. Check your inbox for your welcome email and code TOMIS10.'
          : 'Subscribed successfully. Use code TOMIS10 for 10% off.',
        subscriber,
        persisted: false,
        emailSent: emailRes.sent,
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json({ error: 'Unable to process subscription right now.' }, { status: 400 });
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const body = await request.json();
    const rawEmail = typeof body?.email === 'string' ? body.email.trim().toLowerCase() : '';
    if (!rawEmail) {
      return NextResponse.json({ error: 'Email is required.' }, { status: 400 });
    }

    if (hasDatabaseUrl()) {
      try {
        const { db, newsletterSubscribers, ensureDatabaseSchema } = await import('@tomis/database');
        const { eq } = await import('drizzle-orm');
        await ensureDatabaseSchema();
        await db
          .update(newsletterSubscribers)
          .set({ status: 'unsubscribed', unsubscribedAt: new Date() })
          .where(eq(newsletterSubscribers.email, rawEmail));
        return NextResponse.json({ message: 'Unsubscribed successfully', persisted: true });
      } catch (error) {
        console.error('Newsletter DB delete error:', error);
      }
    }

    const existing = memorySubscribers.find(s => s.email === rawEmail);
    if (!existing) {
      return NextResponse.json({ error: 'Subscriber not found.' }, { status: 404 });
    }
    existing.status = 'unsubscribed';
    existing.unsubscribedAt = new Date().toISOString();
    return NextResponse.json({ message: 'Unsubscribed successfully', persisted: false });
  } catch {
    return NextResponse.json({ error: 'Invalid request body.' }, { status: 400 });
  }
}
