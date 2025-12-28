// src/models/investment.model.js
const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const Investment = sequelize.define('Investment', {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    symbol: { type: DataTypes.STRING, allowNull: false },
    shares: { type: DataTypes.FLOAT, allowNull: false },
    avgPrice: { type: DataTypes.FLOAT, allowNull: false },
  });

  Investment.associate = (models) => {
    Investment.belongsTo(models.User, { foreignKey: 'userId' });
  };

  return Investment;
};
