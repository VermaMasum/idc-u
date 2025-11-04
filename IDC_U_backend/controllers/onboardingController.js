import prisma from "../db.js";

// Get all onboarding options as a flat array
const getAllOnboardingOptions = async (req, res) => {
  try {
    console.log("Fetching all onboarding options...");
    const options = await prisma.onboardingOption.findMany({
      orderBy: [{ step: "asc" }, { category: "asc" }],
      include: {
        title: true,
      },
    });

    console.log("Retrieved options:", JSON.stringify(options, null, 2));
    console.log("Number of options found:", options.length);

    res.json(options);
  } catch (error) {
    console.error("Error fetching onboarding options:", error);
    res.status(500).json({ error: "Failed to fetch onboarding options" });
  }
};

// Add a new onboarding option (admin use)
const createOnboardingOption = async (req, res) => {
  try {
    console.log(
      "Creating onboarding option with data:",
      JSON.stringify(req.body, null, 2)
    );
    const { step, category, label, titleId } = req.body;

    if (!step || !category || !label) {
      return res
        .status(400)
        .json({ error: "Step, category, and label are required" });
    }

    // Prepare the create data
    const createData = {
      step,
      category,
      label,
    };

    // Only add titleId if provided
    if (titleId !== undefined && titleId !== null) {
      const title = await prisma.onboardingTitle.findUnique({
        where: { id: titleId },
      });
      if (!title) {
        console.error(`OnboardingTitle with id ${titleId} not found`);
        return res
          .status(404)
          .json({ error: `OnboardingTitle with id ${titleId} not found` });
      }
      createData.titleId = titleId;
    }

    console.log(
      "Creating option with data:",
      JSON.stringify(createData, null, 2)
    );

    const newOption = await prisma.onboardingOption.create({
      data: createData,
      include: {
        title: true,
      },
    });

    res
      .status(201)
      .json({ message: "Onboarding option created", option: newOption });
  } catch (error) {
    console.error("Error creating onboarding option:", error);

    if (error.code === "P2002") {
      return res.status(400).json({
        error: "A unique constraint would be violated on OnboardingOption",
      });
    }

    if (error.code === "P2003") {
      return res.status(400).json({
        error: "Foreign key constraint failed on the field: titleId",
      });
    }

    res.status(500).json({
      error: "Failed to create onboarding option",
      details: error.message,
    });
  }
};

// Delete an onboarding option (admin use)
const deleteOnboardingOption = async (req, res) => {
  try {
    const { id } = req.params;

    const deletedOption = await prisma.onboardingOption.delete({
      where: { id: parseInt(id) },
      include: {
        title: true,
      },
    });

    res.json({
      message: "Onboarding option deleted successfully",
      option: deletedOption,
    });
  } catch (error) {
    console.error(error);
    if (error.code === "P2025") {
      return res.status(404).json({ error: "Onboarding option not found" });
    }
    res.status(500).json({ error: "Failed to delete onboarding option" });
  }
};

export {
  getAllOnboardingOptions,
  createOnboardingOption,
  deleteOnboardingOption,
};
