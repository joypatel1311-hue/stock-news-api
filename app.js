console.log('APP.JS STARTING...');
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { sequelize } = require('./src/models');

const app = express();
app.use(cors());
app.get('/api/v1/test', (req, res) => res.json({ ok: true }));
app.use(express.json());


// Import your routes
const authRoutes = require('./src/routes/auth.routes');
const investmentsRoutes = require('./src/routes/investments.routes');

app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/investments', investmentsRoutes);

const PORT = process.env.PORT || 4000;
(async () => {
  try {
    await sequelize.authenticate();
    await sequelize.sync();
    app.listen(PORT, () => console.log(`🔥 Server running on port ${PORT}`));
  } catch (err) {
    console.error('❌ DB connection or sync failed:', err);
    process.exit(1);
  }
})();
