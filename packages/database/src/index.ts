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

const SUPABASE_REGIONS = [
  'eu-west-1',
  'eu-west-2',
  'eu-west-3',
  'eu-central-1',
  'eu-north-1',
  'us-east-1',
  'us-east-2',
  'us-west-1',
  'us-west-2',
  'ap-southeast-1',
  'ap-southeast-2',
  'ap-south-1',
  'ap-northeast-1',
  'ap-northeast-2',
  'ca-central-1',
  'sa-east-1',
];

export async function detectSupabasePoolerHost(dbUrl: string): Promise<string | null> {
  const match = dbUrl.match(/^postgres(?:ql)?:\/\/([^:]+):([^@]+)@db\.([a-z0-9]+)\.supabase\.co/i);
  if (!match) return null;
  const [, , encodedPassword, projectRef] = match;

  const hosts: string[] = [];
  for (const region of SUPABASE_REGIONS) {
    hosts.push(`aws-0-${region}.pooler.supabase.com`);
    hosts.push(`aws-1-${region}.pooler.supabase.com`);
  }

  try {
    return await Promise.any(
      hosts.map(async host => {
        const candidateUrl = `postgresql://postgres.${projectRef}:${encodedPassword}@${host}:6543/postgres?sslmode=require`;
        const client = postgres(candidateUrl, {
          prepare: false,
          ssl: 'require',
          max: 1,
          connect_timeout: 4,
          idle_timeout: 2,
        });
        try {
          await client`SELECT 1`;
          return host;
        } finally {
          await client.end({ timeout: 1 }).catch(() => {});
        }
      })
    );
  } catch {
    return null;
  }
}

export * from './schema';
export * from './client/supabase';
