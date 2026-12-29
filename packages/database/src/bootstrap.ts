import type postgres from 'postgres';

let schemaPromise: Promise<void> | null = null;

/**
 * Idempotently ensures the core TOMIS e-commerce tables, enums, and indexes
 * exist in Postgres (safe to call on cold starts against a fresh Supabase DB).
 */
export function ensureDatabaseSchema(sql: postgres.Sql): Promise<void> {
  if (!schemaPromise) {
    schemaPromise = (async () => {
      await sql.unsafe(`
        DO $$ BEGIN
          CREATE TYPE "public"."order_status" AS ENUM(
            'pending', 'paid', 'processing', 'packed', 'shipped',
            'in_transit', 'delivered', 'cancelled', 'returned', 'refunded'
          );
        EXCEPTION WHEN duplicate_object THEN NULL;
        END $$;

        DO $$ BEGIN
          CREATE TYPE "public"."payment_status" AS ENUM(
            'pending', 'completed', 'failed', 'cancelled', 'refunded'
          );
        EXCEPTION WHEN duplicate_object THEN NULL;
        END $$;

        DO $$ BEGIN
          CREATE TYPE "public"."product_status" AS ENUM('draft', 'active', 'archived');
        EXCEPTION WHEN duplicate_object THEN NULL;
        END $$;

        CREATE TABLE IF NOT EXISTS "users" (
          "id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
          "email" varchar(255) NOT NULL UNIQUE,
          "password_hash" varchar(255),
          "first_name" varchar(100),
          "last_name" varchar(100),
          "phone" varchar(20),
          "avatar" text,
          "email_verified" boolean DEFAULT false,
          "created_at" timestamp DEFAULT now() NOT NULL,
          "updated_at" timestamp DEFAULT now() NOT NULL
        );

        CREATE TABLE IF NOT EXISTS "products" (
          "id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
          "name" varchar(255) NOT NULL,
          "slug" varchar(255) NOT NULL UNIQUE,
          "description" text,
          "short_description" text,
          "long_description" text,
          "category" varchar(100),
          "collection" varchar(100),
          "material" varchar(255),
          "fabric_weight" varchar(50),
          "country_of_manufacture" varchar(100),
          "fit_description" text,
          "care_instructions" jsonb DEFAULT '[]'::jsonb,
          "shipping_info" text,
          "return_policy" text,
          "status" "product_status" DEFAULT 'active',
          "seo_title" varchar(255),
          "seo_description" text,
          "seo_keywords" jsonb DEFAULT '[]'::jsonb,
          "tags" jsonb DEFAULT '[]'::jsonb,
          "related_product_ids" jsonb DEFAULT '[]'::jsonb,
          "complete_the_look_ids" jsonb DEFAULT '[]'::jsonb,
          "created_at" timestamp DEFAULT now() NOT NULL,
          "updated_at" timestamp DEFAULT now() NOT NULL
        );

        CREATE TABLE IF NOT EXISTS "product_variants" (
          "id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
          "product_id" uuid NOT NULL REFERENCES "products"("id") ON DELETE cascade,
          "color" varchar(100) NOT NULL,
          "color_code" varchar(7),
          "color_slug" varchar(100),
          "sku" varchar(50) NOT NULL UNIQUE,
          "price" integer NOT NULL,
          "sale_price" integer,
          "in_stock" boolean DEFAULT true,
          "stock_level" integer DEFAULT 0,
          "created_at" timestamp DEFAULT now() NOT NULL,
          "updated_at" timestamp DEFAULT now() NOT NULL
        );

        CREATE TABLE IF NOT EXISTS "orders" (
          "id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
          "order_number" varchar(50) NOT NULL UNIQUE,
          "user_id" uuid REFERENCES "users"("id"),
          "email" varchar(255) NOT NULL,
          "phone" varchar(20),
          "status" "order_status" DEFAULT 'pending',
          "subtotal" integer NOT NULL,
          "shipping_cost" integer DEFAULT 0,
          "discount" integer DEFAULT 0,
          "total" integer NOT NULL,
          "currency" varchar(3) DEFAULT 'NGN',
          "shipping_address" jsonb,
          "billing_address" jsonb,
          "notes" text,
          "created_at" timestamp DEFAULT now() NOT NULL,
          "updated_at" timestamp DEFAULT now() NOT NULL
        );

        CREATE TABLE IF NOT EXISTS "order_items" (
          "id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
          "order_id" uuid NOT NULL REFERENCES "orders"("id") ON DELETE cascade,
          "variant_id" uuid NOT NULL REFERENCES "product_variants"("id"),
          "product_name" varchar(255) NOT NULL,
          "variant_color" varchar(100),
          "size" varchar(10),
          "quantity" integer NOT NULL,
          "price" integer NOT NULL,
          "total" integer NOT NULL
        );

        CREATE TABLE IF NOT EXISTS "payments" (
          "id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
          "order_id" uuid NOT NULL REFERENCES "orders"("id"),
          "provider" varchar(50) NOT NULL,
          "provider_reference" varchar(255),
          "amount" integer NOT NULL,
          "currency" varchar(3) DEFAULT 'NGN',
          "status" "payment_status" DEFAULT 'pending',
          "metadata" jsonb,
          "created_at" timestamp DEFAULT now() NOT NULL,
          "updated_at" timestamp DEFAULT now() NOT NULL
        );

        CREATE TABLE IF NOT EXISTS "newsletter_subscribers" (
          "id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
          "email" varchar(255) NOT NULL UNIQUE,
          "first_name" varchar(100),
          "status" varchar(20) DEFAULT 'active',
          "subscribed_at" timestamp DEFAULT now() NOT NULL,
          "unsubscribed_at" timestamp
        );

        CREATE TABLE IF NOT EXISTS "coupons" (
          "id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
          "code" varchar(50) NOT NULL UNIQUE,
          "description" text,
          "discount_type" varchar(20) NOT NULL,
          "discount_value" integer NOT NULL,
          "min_order_amount" integer,
          "max_uses" integer,
          "used_count" integer DEFAULT 0,
          "starts_at" timestamp,
          "expires_at" timestamp,
          "is_active" boolean DEFAULT true,
          "created_at" timestamp DEFAULT now() NOT NULL
        );

        CREATE UNIQUE INDEX IF NOT EXISTS "orders_number_idx" ON "orders" ("order_number");
        CREATE INDEX IF NOT EXISTS "orders_status_idx" ON "orders" ("status");
        CREATE INDEX IF NOT EXISTS "payments_order_idx" ON "payments" ("order_id");
        CREATE INDEX IF NOT EXISTS "payments_provider_ref_idx" ON "payments" ("provider_reference");
      `);
    })().catch(error => {
      schemaPromise = null;
      throw error;
    });
  }
  return schemaPromise;
}
