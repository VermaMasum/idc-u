/*
  Warnings:

  - You are about to drop the column `images` on the `Venue` table. All the data in the column will be lost.
  - The `address` column on the `Venue` table would be dropped and recreated. This will lead to data loss if there is data in the column.

*/
-- AlterTable
ALTER TABLE "Plan" ADD COLUMN     "activityType" TEXT,
ADD COLUMN     "featuredUntil" TIMESTAMP(3),
ADD COLUMN     "notes" TEXT,
ADD COLUMN     "privacyLevel" TEXT,
ADD COLUMN     "reservationStatus" TEXT,
ADD COLUMN     "scheduledTime" TIMESTAMP(3),
ADD COLUMN     "specialOffer" TEXT;

-- AlterTable
ALTER TABLE "Venue" DROP COLUMN "images",
ADD COLUMN     "photos" TEXT[],
ADD COLUMN     "specialFeatures" TEXT[],
DROP COLUMN "address",
ADD COLUMN     "address" JSONB;
