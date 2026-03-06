const { DataTypes } = require("@sequelize/core");
const { sequelize } = require("../db/database");

const ModelCredits = sequelize.define("credits", {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  cedula: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  nombres: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  apellidos: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  plazo: {
    type: DataTypes.INTEGER,
  },
  tasaInteres: {
    type: DataTypes.DECIMAL(10, 2),
  },
  valorCredito: {
    type: DataTypes.DECIMAL(10, 2),
  },
  cuota: {
    type: DataTypes.DECIMAL(10, 2),
  },
});

ModelCredits.sync({ alter: true });

module.exports = {
  ModelCredits,
};
