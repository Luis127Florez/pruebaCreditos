const { ModelCredits } = require("../../libs/models/credits");

const getOneCredit = async (id) => {
  try {
    const credit = await ModelCredits.findOne({ where: { id } });
    if (!credit) {
      throw new Error("Credit not found");
    }
    return credit;
  } catch (error) {
    console.error("Error fetching credit:", error);
    throw error;
  }
};

module.exports = {
  getOneCredit,
};