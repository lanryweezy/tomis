import { NextRequest, NextResponse } from 'next/server';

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
              message: 'You are already subscribed to TOMIS updates.',
              subscriber: existing,
              alreadySubscribed: true,
              persisted: true,
            });
          }

          const [reactivated] = await db
            .update(newsletterSubscribers)
            .set({ status: 'active', unsubscribedAt: null, firstName: firstName || existing.firstName })
            .where(eq(newsletterSubscribers.id, existing.id))
            .returning();

          return NextResponse.json({
            message: 'Welcome back to the TOMIS inner circle.',
            subscriber: reactivated,
            persisted: true,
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

        return NextResponse.json(
          { message: 'Subscribed successfully', subscriber: created, persisted: true },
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
        });
      }
      existing.status = 'active';
      existing.unsubscribedAt = undefined;
      return NextResponse.json({ message: 'Welcome back to the TOMIS inner circle.', subscriber: existing, persisted: false });
    }

    const subscriber: Subscriber = {
      id: `sub-${Date.now()}`,
      email: rawEmail,
      firstName,
      status: 'active',
      subscribedAt: new Date().toISOString(),
    };
    memorySubscribers.push(subscriber);
    return NextResponse.json({ message: 'Subscribed successfully', subscriber, persisted: false }, { status: 201 });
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
        const { db, newsletterSubscribers } = await import('@tomis/database');
        const { eq } = await import('drizzle-orm');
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
