const { ModelCredits } = require("../../libs/models/credits");

const getAllCredits = async () => {
  try {
    const credits = await ModelCredits.findAll();
    return credits;
  } catch (error) {
    console.error("Error fetching credits:", error);
    throw error;
  }
};

module.exports = {
  getAllCredits,
};