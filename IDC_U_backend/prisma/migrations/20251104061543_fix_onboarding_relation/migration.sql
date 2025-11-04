/*
  Warnings:

  - You are about to drop the `_UserPreferencesOptions` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "public"."UserPreferences" DROP CONSTRAINT "UserPreferences_userId_fkey";

-- DropForeignKey
ALTER TABLE "public"."_UserPreferencesOptions" DROP CONSTRAINT "_UserPreferencesOptions_A_fkey";

-- DropForeignKey
ALTER TABLE "public"."_UserPreferencesOptions" DROP CONSTRAINT "_UserPreferencesOptions_B_fkey";

-- DropTable
DROP TABLE "public"."_UserPreferencesOptions";

-- CreateTable
CREATE TABLE "OTP" (
    "id" SERIAL NOT NULL,
    "email" TEXT NOT NULL,
    "otp" TEXT NOT NULL,
    "type" TEXT NOT NULL,
    "expiresAt" TIMESTAMP(3) NOT NULL,
    "used" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "OTP_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "_OnboardingOptionToUserPreferences" (
    "A" INTEGER NOT NULL,
    "B" INTEGER NOT NULL,

    CONSTRAINT "_OnboardingOptionToUserPreferences_AB_pkey" PRIMARY KEY ("A","B")
);

-- CreateIndex
CREATE INDEX "OTP_email_otp_idx" ON "OTP"("email", "otp");

-- CreateIndex
CREATE INDEX "OTP_expiresAt_idx" ON "OTP"("expiresAt");

-- CreateIndex
CREATE INDEX "_OnboardingOptionToUserPreferences_B_index" ON "_OnboardingOptionToUserPreferences"("B");

-- AddForeignKey
ALTER TABLE "UserPreferences" ADD CONSTRAINT "UserPreferences_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_OnboardingOptionToUserPreferences" ADD CONSTRAINT "_OnboardingOptionToUserPreferences_A_fkey" FOREIGN KEY ("A") REFERENCES "OnboardingOption"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_OnboardingOptionToUserPreferences" ADD CONSTRAINT "_OnboardingOptionToUserPreferences_B_fkey" FOREIGN KEY ("B") REFERENCES "UserPreferences"("id") ON DELETE CASCADE ON UPDATE CASCADE;
