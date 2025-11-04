-- AlterTable
ALTER TABLE "UserPreferences" ADD COLUMN     "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP;

-- CreateTable
CREATE TABLE "OnboardingOption" (
    "id" SERIAL NOT NULL,
    "step" INTEGER NOT NULL,
    "category" TEXT NOT NULL,
    "label" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "OnboardingOption_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "UserPreferenceOption" (
    "id" SERIAL NOT NULL,
    "userPreferenceId" INTEGER NOT NULL,
    "onboardingOptionId" INTEGER NOT NULL,

    CONSTRAINT "UserPreferenceOption_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "UserPreferenceOption" ADD CONSTRAINT "UserPreferenceOption_userPreferenceId_fkey" FOREIGN KEY ("userPreferenceId") REFERENCES "UserPreferences"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "UserPreferenceOption" ADD CONSTRAINT "UserPreferenceOption_onboardingOptionId_fkey" FOREIGN KEY ("onboardingOptionId") REFERENCES "OnboardingOption"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
