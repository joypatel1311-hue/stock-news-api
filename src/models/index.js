// src/models/index.js
const sequelize = require('../config/db');

const models = {};

// import models
models.User = require('./user.model.js')(sequelize);
models.Investment = require('./investment.model.js')(sequelize);

// run associations
Object.values(models).forEach((model) => {
  if (typeof model.associate === 'function') {
    model.associate(models);
  }
});

module.exports = {
  sequelize,
  ...models,
};