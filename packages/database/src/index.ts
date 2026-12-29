import { drizzle } from 'drizzle-orm/postgres-js';
import postgres from 'postgres';
import * as schema from './schema';
import { ensureDatabaseSchema as runBootstrap } from './bootstrap';

const connectionString =
  process.env.DATABASE_URL ||
  process.env.POSTGRES_URL ||
  process.env.POSTGRES_PRISMA_URL ||
  'postgresql://localhost:5432/tomis';

const isSupabase = connectionString.includes('supabase.');

// prepare: false is required for Supabase Supavisor/PgBouncer transaction pooling
export const sqlClient = postgres(connectionString, {
  prepare: false,
  ssl: isSupabase ? 'require' : undefined,
  max: 5,
  idle_timeout: 20,
  connect_timeout: 10,
});

export const db = drizzle(sqlClient, { schema });

export function ensureDatabaseSchema() {
  return runBootstrap(sqlClient);
}

export * from './schema';
export * from './client/supabase';
