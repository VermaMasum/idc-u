import prisma from "../db.js";

// Create or update preferences for logged-in user
export const createOrUpdatePreferences = async (req, res) => {
  try {
    const userId = req.userId;
    const {
      relationStatus,
      vibes,
      activities,
      avoidPreference,
      favouriteArea,
      feelingExtra,
      dietaryNeed,
      specialFeature,
      otherNotes,
      selectedOptionIds, // Array of OnboardingOption IDs
    } = req.body;

    // Validate relation status enum
    if (
      relationStatus &&
      !["SINGLE", "CUFFED", "SOMEWHERE_BETWEEN"].includes(relationStatus)
    ) {
      return res.status(400).json({ error: "Invalid relation status" });
    }

    // Validate arrays contain only numbers
    const arrayFields = {
      vibes,
      activities,
      avoidPreference,
      favouriteArea,
      dietaryNeed,
      specialFeature,
      selectedOptionIds,
    };
    for (const [field, value] of Object.entries(arrayFields)) {
      if (
        value &&
        (!Array.isArray(value) ||
          !value.every((v) => Number.isInteger(Number(v))))
      ) {
        return res.status(400).json({
          error: `Invalid ${field} array - must contain only integers`,
        });
      }
    }

    // Validate and prepare selectedOptionIds if provided
    let validOptionIds = [];
    if (
      selectedOptionIds &&
      Array.isArray(selectedOptionIds) &&
      selectedOptionIds.length > 0
    ) {
      const parsedIds = selectedOptionIds.map((id) => parseInt(id));

      // Check if all option IDs exist in the database
      const existingOptions = await prisma.onboardingOption.findMany({
        where: {
          id: { in: parsedIds },
        },
        select: { id: true },
      });

      const existingIds = existingOptions.map((opt) => opt.id);
      const missingIds = parsedIds.filter((id) => !existingIds.includes(id));

      if (missingIds.length > 0) {
        return res.status(400).json({
          error: "Invalid onboarding option IDs",
          details: `The following option IDs do not exist: ${missingIds.join(
            ", "
          )}`,
          missingIds,
        });
      }

      validOptionIds = existingIds;
    }

    // Prepare data object - ensure arrays are properly formatted
    const preferencesData = {
      relationStatus: relationStatus || undefined,
      vibes: vibes && Array.isArray(vibes) ? vibes.map((v) => parseInt(v)) : [],
      activities:
        activities && Array.isArray(activities)
          ? activities.map((v) => parseInt(v))
          : [],
      avoidPreference:
        avoidPreference && Array.isArray(avoidPreference)
          ? avoidPreference.map((v) => parseInt(v))
          : [],
      favouriteArea:
        favouriteArea && Array.isArray(favouriteArea)
          ? favouriteArea.map((v) => parseInt(v))
          : [],
      feelingExtra: feelingExtra === undefined ? undefined : !!feelingExtra,
      dietaryNeed:
        dietaryNeed && Array.isArray(dietaryNeed)
          ? dietaryNeed.map((v) => parseInt(v))
          : [],
      specialFeature:
        specialFeature && Array.isArray(specialFeature)
          ? specialFeature.map((v) => parseInt(v))
          : [],
      otherNotes: otherNotes || undefined,
    };

    // Check if preferences already exist for this user
    const existingPreferences = await prisma.userPreferences.findUnique({
      where: { userId },
      include: {
        options: true,
      },
    });

    if (existingPreferences) {
      // If updating, first disconnect existing options
      if (validOptionIds.length > 0) {
        await prisma.userPreferences.update({
          where: { userId },
          data: {
            options: {
              set: [], // Disconnect all existing options
            },
          },
        });
      }

      // Update existing preferences
      const updateData = {
        ...preferencesData,
        ...(validOptionIds.length > 0
          ? {
              options: {
                connect: validOptionIds.map((id) => ({ id })),
              },
            }
          : {}),
      };

      const updatedPreferences = await prisma.userPreferences.update({
        where: { userId },
        data: updateData,
        include: {
          options: {
            include: {
              title: true,
            },
          },
        },
      });

      res.json({
        message: "Preferences updated successfully",
        preferences: updatedPreferences,
      });
    } else {
      // Create new preferences
      const createData = {
        ...preferencesData,
        user: {
          connect: { id: userId },
        },
        ...(validOptionIds.length > 0
          ? {
              options: {
                connect: validOptionIds.map((id) => ({ id })),
              },
            }
          : {}),
      };

      const newPreferences = await prisma.userPreferences.create({
        data: createData,
        include: {
          options: {
            include: {
              title: true,
            },
          },
        },
      });

      res.status(201).json({
        message: "Preferences created successfully",
        preferences: newPreferences,
      });
    }
  } catch (error) {
    console.error("Error saving preferences:", error);
    res
      .status(500)
      .json({ error: "Failed to save preferences", details: error.message });
  }
};

// Get current user's preferences
export const getMyPreferences = async (req, res) => {
  try {
    const userId = req.userId;

    const preferences = await prisma.userPreferences.findUnique({
      where: { userId },
      include: {
        options: {
          include: {
            title: true,
          },
        },
      },
    });

    if (!preferences) {
      return res.status(404).json({ error: "Preferences not found" });
    }

    res.json(preferences);
  } catch (error) {
    console.error("Error fetching preferences:", error);
    res.status(500).json({ error: "Failed to fetch preferences" });
  }
};

// Get preferences by user ID (admin)
export const getPreferencesById = async (req, res) => {
  try {
    const { id } = req.params;
    const preferences = await prisma.userPreferences.findUnique({
      where: { id: parseInt(id) },
      include: {
        user: true,
        options: {
          include: {
            title: true,
          },
        },
      },
    });

    if (!preferences) {
      return res.status(404).json({ error: "Preferences not found" });
    }

    res.json(preferences);
  } catch (error) {
    console.error("Error fetching preferences:", error);
    res.status(500).json({ error: "Failed to fetch preferences" });
  }
};

// Delete preferences (admin)
export const deletePreferences = async (req, res) => {
  try {
    const { id } = req.params;
    await prisma.userPreferences.delete({
      where: { id: parseInt(id) },
    });
    res.json({ message: "Preferences deleted successfully" });
  } catch (error) {
    console.error("Error deleting preferences:", error);
    if (error.code === "P2025") {
      return res.status(404).json({ error: "Preferences not found" });
    }
    res.status(500).json({ error: "Failed to delete preferences" });
  }
};
