// src/seed.js
const bcrypt = require('bcrypt');
const models = require('./models');

async function seed() {
  await models.sequelize.sync({ force: true });
  const passwordHash = await bcrypt.hash('password123', 10);
  const user = await models.User.create({ email: 'test@example.com', passwordHash });
  console.log('Seeded user:', user.email);
  process.exit(0);
}

seed().catch(err => {
  console.error(err);
  process.exit(1);
});
