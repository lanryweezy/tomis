import { drizzle } from 'drizzle-orm/postgres-js';
import postgres from 'postgres';
import * as schema from './schema';

const connectionString =
  process.env.DATABASE_URL ||
  process.env.POSTGRES_URL ||
  process.env.POSTGRES_PRISMA_URL ||
  'postgresql://localhost:5432/tomis';

// prepare: false is required for Supabase PgBouncer transaction pooling
const client = postgres(connectionString, { prepare: false });
export const db = drizzle(client, { schema });

export * from './schema';
export * from './client/supabase';
