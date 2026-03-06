const { ModelCredits } = require("../../libs/models/credits");

const createCredits = async (creditData) => {
  try {
    const { cedula, nombres, apellidos, plazo, tasaInteres, valorCredito } =
      creditData;

    if (
      !cedula ||
      !nombres ||
      !apellidos ||
      !plazo ||
      !tasaInteres ||
      !valorCredito
    ) {
      throw new Error("Error creating credit: Missing required fields");
    }

    if (plazo <= 0) {
      throw new Error("Error creating credit: Invalid plazo");
    }

    if (valorCredito <= 0) {
      throw new Error("Error creating credit: Invalid valorCredito");
    }

    if (tasaInteres < 0) {
      throw new Error("Error creating credit: Invalid tasaInteres");
    }

    const newCredit = await ModelCredits.create({
      cedula,
      nombres,
      apellidos,
      plazo,
      tasaInteres,
      valorCredito,
      cuota: (valorCredito + (valorCredito * tasaInteres) / 100) / plazo,
    });
    return newCredit;
  } catch (error) {
    console.error("Error creating credit:", error);
    throw error;
  }
};

module.exports = {
  createCredits,
};
