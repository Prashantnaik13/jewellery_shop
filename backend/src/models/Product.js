const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Product = sequelize.define('Product', {
  id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
  name: { type: DataTypes.STRING, allowNull: false },
  slug: { type: DataTypes.STRING, allowNull: false, unique: true },
  sku: { type: DataTypes.STRING, allowNull: false, unique: true },
  metalType: { type: DataTypes.ENUM('gold', 'silver', 'platinum', 'diamond', 'gemstone', 'other'), defaultValue: 'gold' },
  purity: { type: DataTypes.STRING, defaultValue: '22K' },
  gemstone: { type: DataTypes.STRING },
  weight: { type: DataTypes.DECIMAL(10, 2), defaultValue: 0 },
  price: { type: DataTypes.DECIMAL(12, 2), allowNull: false },
  makingCharges: { type: DataTypes.DECIMAL(12, 2), defaultValue: 0 },
  discountPercent: { type: DataTypes.DECIMAL(5, 2), defaultValue: 0 },
  stock: { type: DataTypes.INTEGER, defaultValue: 0 },
  description: { type: DataTypes.TEXT },
  careInstructions: { type: DataTypes.TEXT },
  isFeatured: { type: DataTypes.BOOLEAN, defaultValue: false },
  isActive: { type: DataTypes.BOOLEAN, defaultValue: true }
});

module.exports = Product;
