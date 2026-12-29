import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  const rawDbUrl =
    process.env.DATABASE_URL || process.env.POSTGRES_URL || process.env.POSTGRES_PRISMA_URL || '';
  const hasDatabase = Boolean(rawDbUrl);

  const payload: Record<string, unknown> = {
    flutterwave: Boolean(process.env.FLUTTERWAVE_SECRET_KEY || process.env.FLW_SECRET_KEY),
    paystack: Boolean(process.env.PAYSTACK_SECRET_KEY),
    supabase: Boolean(
      process.env.NEXT_PUBLIC_SUPABASE_URL &&
        (process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY)
    ),
    database: hasDatabase,
  };

  if (hasDatabase && request.nextUrl.searchParams.get('check') === 'db') {
    try {
      const { ensureDatabaseSchema, sqlClient } = await import('@tomis/database');
      await ensureDatabaseSchema();
      const rows = await sqlClient`
        SELECT count(*)::int AS table_count
        FROM information_schema.tables
        WHERE table_schema = 'public'
      `;
      payload.databaseConnected = true;
      payload.publicTables = rows[0]?.table_count ?? 0;
    } catch (err) {
      const errObj = err as { code?: string };
      payload.databaseConnected = false;
      payload.databaseErrorCode = errObj?.code || 'CONNECTION_FAILED';
      if (errObj?.code === 'ENOTFOUND' || errObj?.code === 'ENETUNREACH') {
        const { detectSupabasePoolerHost } = await import('@tomis/database');
        const detectedHost = await detectSupabasePoolerHost(rawDbUrl);
        if (detectedHost) {
          payload.suggestedPoolerHost = detectedHost;
        }
      }
    }
  }

  return NextResponse.json(payload);
}
