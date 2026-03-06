const express = require("express");
const { createCredits } = require("../usesCase/credits/createCredits");
const { getOneCredit } = require("../usesCase/credits/getOneCredit");
const { updateCredit } = require("../usesCase/credits/updateCredits");
const { deleteCredit } = require("../usesCase/credits/deleteCredit");
const { getAllCredits } = require("../usesCase/credits/getAllCredits");

const routersCredits = express.Router();

routersCredits.get("/getCredits", async (req, res) => {
  try {
    const credit = await getAllCredits();
    res.json(credit);
  } catch (error) {
    res.status(404).json({ error: error.message });
  }
});

routersCredits.post("/createCredits", (req, res) => {
  createCredits({
    cedula: req.body.cedula,
    nombres: req.body.nombres,
    apellidos: req.body.apellidos,
    plazo: req.body.plazo,
    tasaInteres: req.body.tasaInteres,
    valorCredito: req.body.valorCredito,
  })
    .then((newCredit) => {
      res.json(newCredit);
    })
    .catch((error) => {
      res.status(400).json({ error: error.message });
    });
});

routersCredits.get("/getCredit/:id", async (req, res) => {
  try {
    const credit = await getOneCredit(req.params.id);
    res.json(credit);
  } catch (error) {
    res.status(404).json({ error: error.message });
  }
});

routersCredits.put("/updateCredit/:id", async (req, res) => {
  try {
    updateCredit({
      id: req.params.id,
      cedula: req.body.cedula,
      nombres: req.body.nombres,
      apellidos: req.body.apellidos,
      plazo: req.body.plazo,
      tasaInteres: req.body.tasaInteres,
      valorCredito: req.body.valorCredito,
    })
      .then((newCredit) => {
        res.json(newCredit);
      })
      .catch((error) => {
        res.status(400).json({ error: error.message });
      });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

routersCredits.delete("/deleteCredit/:id", async (req, res) => {
  try {
    const deletedCredit = await deleteCredit(req.params.id);
    res.json(deletedCredit);
  } catch (error) {
    res.status(404).json({ error: error.message });
  }
});

module.exports = {
  routersCredits,
};
