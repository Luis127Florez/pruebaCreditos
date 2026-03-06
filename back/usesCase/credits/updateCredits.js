const { ModelCredits } = require("../../libs/models/credits");
const { getOneCredit } = require("./getOneCredit");

const updateCredit = async (creditData) => {
  try {
    const { id, cedula, nombres, apellidos, plazo, tasaInteres, valorCredito } =
      creditData;

    const existingCredit = await getOneCredit(id);

    if (plazo) {
      if (plazo <= 0) {
        throw new Error("Error creating credit: Invalid plazo");
      }
    }

    if (valorCredito) {
      if (valorCredito <= 0) {
        throw new Error("Error creating credit: Invalid valorCredito");
      }
    }

    if (tasaInteres) {
      if (tasaInteres < 0) {
        throw new Error("Error creating credit: Invalid tasaInteres");
      }
    }

    await ModelCredits.update(
      {
        ...(cedula ? { cedula } : {}),
        ...(nombres ? { nombres } : {}),
        ...(apellidos ? { apellidos } : {}),
        ...(plazo ? { plazo } : {}),
        ...(tasaInteres ? { tasaInteres } : {}),
        ...(valorCredito ? { valorCredito } : {}),
        cuota:
          ((existingCredit.valorCredito || valorCredito) +
            ((existingCredit.valorCredito || valorCredito) *
              (existingCredit.tasaInteres || tasaInteres)) /
              100) /
            existingCredit.plazo || plazo,
      },
      { where: { id } },
    );

    return {
      ...existingCredit,
      ...{
        ...(cedula ? { cedula } : {}),
        ...(nombres ? { nombres } : {}),
        ...(apellidos ? { apellidos } : {}),
        ...(plazo ? { plazo } : {}),
        ...(tasaInteres ? { tasaInteres } : {}),
        ...(valorCredito ? { valorCredito } : {}),
        cuota:
          ((existingCredit.valorCredito || valorCredito) +
            ((existingCredit.valorCredito || valorCredito) *
              (existingCredit.tasaInteres || tasaInteres)) /
              100) /
            existingCredit.plazo || plazo,
      },
    };
  } catch (error) {
    console.error("Error updating credit:", error);
    throw error;
  }
};

module.exports = {
  updateCredit,
};
