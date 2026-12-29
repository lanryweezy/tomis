import { NextResponse } from 'next/server';

export async function GET() {
  return NextResponse.json({
    flutterwave: Boolean(process.env.FLUTTERWAVE_SECRET_KEY || process.env.FLW_SECRET_KEY),
    paystack: Boolean(process.env.PAYSTACK_SECRET_KEY),
    supabase: Boolean(
      process.env.NEXT_PUBLIC_SUPABASE_URL &&
        (process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY)
    ),
    database: Boolean(process.env.DATABASE_URL || process.env.POSTGRES_URL || process.env.POSTGRES_PRISMA_URL),
  });
}
