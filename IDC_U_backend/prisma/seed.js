// import { PrismaClient } from "@prisma/client";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Starting database seed...");

  // Delete existing data
  await prisma.onboardingTitle.deleteMany();
  await prisma.onboardingOption.deleteMany();

  const onboardingData = [
    // Step 1: Relationship Status
    { step: 1, category: "relationshipStatus", label: "single" },
    { step: 1, category: "relationshipStatus", label: "somewhere in between" },
    { step: 1, category: "relationshipStatus", label: "cuffed" },

    // Step 2: Date Vibes
    { step: 2, category: "dateVibes", label: "flirty & fun" },
    { step: 2, category: "dateVibes", label: "romantic af" },
    { step: 2, category: "dateVibes", label: "low-key cool" },
    { step: 2, category: "dateVibes", label: "cozy corners" },
    { step: 2, category: "dateVibes", label: "scene & be seen" },
    { step: 2, category: "dateVibes", label: "artsy/quirky" },

    // Step 3: Activities You Enjoy
    { step: 3, category: "activities", label: "coffee meetups" },
    { step: 3, category: "activities", label: "cocktails & drinks" },
    { step: 3, category: "activities", label: "dinner out" },
    { step: 3, category: "activities", label: "brunch" },
    { step: 3, category: "activities", label: "live music" },
    { step: 3, category: "activities", label: "theatre / comedy" },
    { step: 3, category: "activities", label: "sports / games" },
    { step: 3, category: "activities", label: "museums & galleries" },
    { step: 3, category: "activities", label: "parks & nature" },

    // Step 4: What to Avoid
    { step: 4, category: "avoid", label: "crowded clubs" },
    { step: 4, category: "avoid", label: "$$$ fine dining" },
    { step: 4, category: "avoid", label: "outdoor only" },
    { step: 4, category: "avoid", label: "loud music" },
    { step: 4, category: "avoid", label: "long travel times" },
    { step: 4, category: "avoid", label: "sports bars" },

    // Step 5: Favorite Areas
    { step: 5, category: "favoriteAreas", label: "manhattan" },
    { step: 5, category: "favoriteAreas", label: "brooklyn" },
    { step: 5, category: "favoriteAreas", label: "queens" },
    { step: 5, category: "favoriteAreas", label: "midtown" },
    { step: 5, category: "favoriteAreas", label: "soho" },
    { step: 5, category: "favoriteAreas", label: "chelsea" },
    { step: 5, category: "favoriteAreas", label: "tribeca" },

    // Step 6: Feeling Extra
    { step: 6, category: "feelingExtra", label: "yes" },
    { step: 6, category: "feelingExtra", label: "no" },

    // Step 7: Dietary Needs
    { step: 7, category: "dietaryNeeds", label: "vegetarian options" },
    { step: 7, category: "dietaryNeeds", label: "vegan friendly" },
    { step: 7, category: "dietaryNeeds", label: "kosher" },
    { step: 7, category: "dietaryNeeds", label: "gluten free" },

    // Step 8: Special Features
    { step: 8, category: "specialFeatures", label: "rooftop views" },
    { step: 8, category: "specialFeatures", label: "dog friendly" },
    { step: 8, category: "specialFeatures", label: "outdoor seating" },
    { step: 8, category: "specialFeatures", label: "live entertainment" },
    { step: 8, category: "specialFeatures", label: "intimate seating" },
    { step: 8, category: "specialFeatures", label: "historic venues" },
  ];

  // Get unique categories
  const categories = [...new Set(onboardingData.map((item) => item.category))];

  // Create titles and options
  for (const category of categories) {
    const title = await prisma.onboardingTitle.create({
      data: { title: category },
    });

    const options = onboardingData.filter((item) => item.category === category);
    for (const option of options) {
      await prisma.onboardingOption.create({
        data: {
          titleId: title.id,
          step: option.step,
          category: option.category,
          label: option.label,
        },
      });
    }
  }

  console.log("✅ Onboarding data seeded successfully!");
}

main()
  .catch((err) => {
    console.error("🚨 Seed script failed:", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
    console.log("🔚 Prisma disconnected.");
  });
