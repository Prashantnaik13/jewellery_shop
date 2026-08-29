const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const StoreLocation = sequelize.define('StoreLocation', {
  id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
  name: { type: DataTypes.STRING, allowNull: false },
  address: { type: DataTypes.TEXT, allowNull: false },
  city: { type: DataTypes.STRING, allowNull: false },
  state: { type: DataTypes.STRING, allowNull: false },
  pincode: { type: DataTypes.STRING },
  phone: { type: DataTypes.STRING },
  email: { type: DataTypes.STRING },
  latitude: { type: DataTypes.DECIMAL(10, 7) },
  longitude: { type: DataTypes.DECIMAL(10, 7) },
  openingHours: { type: DataTypes.JSON },
  isPrimary: { type: DataTypes.BOOLEAN, defaultValue: false }
});

module.exports = StoreLocation;
