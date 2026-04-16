ALTER TABLE "feeds" ALTER COLUMN "category" SET NOT NULL;--> statement-breakpoint
ALTER TABLE "feeds" ADD COLUMN "lastFetchedAt" timestamp with time zone DEFAULT now() NOT NULL;--> statement-breakpoint
ALTER TABLE "feeds" ADD COLUMN "lastFetchSuccessful" boolean DEFAULT true NOT NULL;--> statement-breakpoint
ALTER TABLE "feeds" ADD COLUMN "lastFetchError" text;--> statement-breakpoint
ALTER TABLE "feeds" ADD COLUMN "lastUpdatedAt" timestamp with time zone;--> statement-breakpoint
ALTER TABLE "feeds" DROP COLUMN "isActive";