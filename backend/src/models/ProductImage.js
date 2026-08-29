const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const ProductImage = sequelize.define('ProductImage', {
  id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
  url: { type: DataTypes.STRING(1000), allowNull: false },
  alt: { type: DataTypes.STRING },
  sortOrder: { type: DataTypes.INTEGER, defaultValue: 0 },
  isPrimary: { type: DataTypes.BOOLEAN, defaultValue: false }
});

module.exports = ProductImage;
