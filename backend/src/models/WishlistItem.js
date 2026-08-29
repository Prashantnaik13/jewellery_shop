const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const WishlistItem = sequelize.define('WishlistItem', {
  id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true }
}, {
  indexes: [{ unique: true, fields: ['userId', 'productId'] }]
});

module.exports = WishlistItem;
