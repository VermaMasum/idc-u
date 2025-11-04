import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function seedOnboardingTitle() {
  try {
    const title = await prisma.onboardingTitle.create({
      data: {
        title: "Vibes",
      },
    });

    console.log("Created onboarding title:", title);
  } catch (error) {
    console.error("Error creating title:", error);
  } finally {
    await prisma.$disconnect();
  }
}

seedOnboardingTitle();
