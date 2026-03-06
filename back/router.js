const express = require('express');
const { routersCredits } = require('./controller/credits');

const routers = express.Router();

routers.use('/credits', routersCredits);

module.exports = {
  routers,
};