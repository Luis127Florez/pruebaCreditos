const { ModelCredits } = require("../../libs/models/credits");

const deleteCredit = async (id) => {
  try {
    const credit = await ModelCredits.findOne({ where: { id } });
    if (!credit) {
      throw new Error("Credit not found");
    }
    await ModelCredits.destroy({ where: { id } });
    return credit;
  } catch (error) {
    console.error("Error fetching credit:", error);
    throw error;
  }
};

module.exports = {
  deleteCredit,
};
