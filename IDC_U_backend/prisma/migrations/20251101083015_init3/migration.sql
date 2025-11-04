/*
  Warnings:

  - You are about to drop the column `category` on the `OnboardingOption` table. All the data in the column will be lost.
  - You are about to drop the column `step` on the `OnboardingOption` table. All the data in the column will be lost.
  - You are about to drop the column `feelingExtrovert` on the `UserPreferences` table. All the data in the column will be lost.
  - The `relationStatus` column on the `UserPreferences` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - The `vibes` column on the `UserPreferences` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - The `activities` column on the `UserPreferences` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - The `avoidPreference` column on the `UserPreferences` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - You are about to drop the `UserPreferenceOption` table. If the table is not empty, all the data it contains will be lost.

*/
-- CreateEnum
CREATE TYPE "RelationStatus" AS ENUM ('SINGLE', 'CUFFED', 'SOMEWHERE_BETWEEN');

-- DropForeignKey
ALTER TABLE "public"."UserPreferenceOption" DROP CONSTRAINT "UserPreferenceOption_onboardingOptionId_fkey";

-- DropForeignKey
ALTER TABLE "public"."UserPreferenceOption" DROP CONSTRAINT "UserPreferenceOption_userPreferenceId_fkey";

-- AlterTable
ALTER TABLE "OnboardingOption" DROP COLUMN "category",
DROP COLUMN "step",
ADD COLUMN     "titleId" INTEGER;

-- AlterTable
ALTER TABLE "UserPreferences" DROP COLUMN "feelingExtrovert",
ADD COLUMN     "feelingExtra" BOOLEAN,
DROP COLUMN "relationStatus",
ADD COLUMN     "relationStatus" "RelationStatus",
DROP COLUMN "vibes",
ADD COLUMN     "vibes" INTEGER[],
DROP COLUMN "activities",
ADD COLUMN     "activities" INTEGER[],
DROP COLUMN "avoidPreference",
ADD COLUMN     "avoidPreference" INTEGER[];

-- DropTable
DROP TABLE "public"."UserPreferenceOption";

-- CreateTable
CREATE TABLE "OnboardingTitle" (
    "id" SERIAL NOT NULL,
    "title" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "OnboardingTitle_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "_UserPreferencesOptions" (
    "A" INTEGER NOT NULL,
    "B" INTEGER NOT NULL,

    CONSTRAINT "_UserPreferencesOptions_AB_pkey" PRIMARY KEY ("A","B")
);

-- CreateIndex
CREATE INDEX "_UserPreferencesOptions_B_index" ON "_UserPreferencesOptions"("B");

-- AddForeignKey
ALTER TABLE "OnboardingOption" ADD CONSTRAINT "OnboardingOption_titleId_fkey" FOREIGN KEY ("titleId") REFERENCES "OnboardingTitle"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_UserPreferencesOptions" ADD CONSTRAINT "_UserPreferencesOptions_A_fkey" FOREIGN KEY ("A") REFERENCES "OnboardingOption"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_UserPreferencesOptions" ADD CONSTRAINT "_UserPreferencesOptions_B_fkey" FOREIGN KEY ("B") REFERENCES "UserPreferences"("id") ON DELETE CASCADE ON UPDATE CASCADE;
