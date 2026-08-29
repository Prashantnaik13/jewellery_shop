const sequelize = require('../config/database');

const User = require('./User');
const Address = require('./Address');
const Category = require('./Category');
const Product = require('./Product');
const ProductImage = require('./ProductImage');
const Service = require('./Service');
const Appointment = require('./Appointment');
const CartItem = require('./CartItem');
const WishlistItem = require('./WishlistItem');
const Order = require('./Order');
const OrderItem = require('./OrderItem');
const Payment = require('./Payment');
const ContactMessage = require('./ContactMessage');
const Review = require('./Review');
const StaffTask = require('./StaffTask');
const StoreLocation = require('./StoreLocation');

User.hasMany(Address, { foreignKey: 'userId', as: 'addresses', onDelete: 'CASCADE' });
Address.belongsTo(User, { foreignKey: 'userId', as: 'user' });

Category.hasMany(Product, { foreignKey: 'categoryId', as: 'products' });
Product.belongsTo(Category, { foreignKey: 'categoryId', as: 'category' });

Product.hasMany(ProductImage, { foreignKey: 'productId', as: 'images', onDelete: 'CASCADE' });
ProductImage.belongsTo(Product, { foreignKey: 'productId', as: 'product' });

User.hasMany(CartItem, { foreignKey: 'userId', as: 'cartItems', onDelete: 'CASCADE' });
CartItem.belongsTo(User, { foreignKey: 'userId', as: 'user' });
Product.hasMany(CartItem, { foreignKey: 'productId', as: 'cartItems' });
CartItem.belongsTo(Product, { foreignKey: 'productId', as: 'product' });

User.hasMany(WishlistItem, { foreignKey: 'userId', as: 'wishlistItems', onDelete: 'CASCADE' });
WishlistItem.belongsTo(User, { foreignKey: 'userId', as: 'user' });
Product.hasMany(WishlistItem, { foreignKey: 'productId', as: 'wishlistItems' });
WishlistItem.belongsTo(Product, { foreignKey: 'productId', as: 'product' });

Service.hasMany(Appointment, { foreignKey: 'serviceId', as: 'appointments' });
Appointment.belongsTo(Service, { foreignKey: 'serviceId', as: 'service' });
User.hasMany(Appointment, { foreignKey: 'userId', as: 'appointments' });
Appointment.belongsTo(User, { foreignKey: 'userId', as: 'customer' });
User.hasMany(Appointment, { foreignKey: 'staffId', as: 'staffAppointments' });
Appointment.belongsTo(User, { foreignKey: 'staffId', as: 'staff' });

User.hasMany(Order, { foreignKey: 'userId', as: 'orders' });
Order.belongsTo(User, { foreignKey: 'userId', as: 'customer' });
User.hasMany(Order, { foreignKey: 'staffId', as: 'assignedOrders' });
Order.belongsTo(User, { foreignKey: 'staffId', as: 'staff' });
Order.hasMany(OrderItem, { foreignKey: 'orderId', as: 'items', onDelete: 'CASCADE' });
OrderItem.belongsTo(Order, { foreignKey: 'orderId', as: 'order' });
Product.hasMany(OrderItem, { foreignKey: 'productId', as: 'orderItems' });
OrderItem.belongsTo(Product, { foreignKey: 'productId', as: 'product' });

Order.hasMany(Payment, { foreignKey: 'orderId', as: 'payments', onDelete: 'CASCADE' });
Payment.belongsTo(Order, { foreignKey: 'orderId', as: 'order' });
User.hasMany(Payment, { foreignKey: 'userId', as: 'payments' });
Payment.belongsTo(User, { foreignKey: 'userId', as: 'customer' });

User.hasMany(ContactMessage, { foreignKey: 'assignedTo', as: 'assignedMessages' });
ContactMessage.belongsTo(User, { foreignKey: 'assignedTo', as: 'assignee' });

Product.hasMany(Review, { foreignKey: 'productId', as: 'reviews', onDelete: 'CASCADE' });
Review.belongsTo(Product, { foreignKey: 'productId', as: 'product' });
User.hasMany(Review, { foreignKey: 'userId', as: 'reviews' });
Review.belongsTo(User, { foreignKey: 'userId', as: 'customer' });

User.hasMany(StaffTask, { foreignKey: 'assignedTo', as: 'tasks' });
StaffTask.belongsTo(User, { foreignKey: 'assignedTo', as: 'assignee' });
User.hasMany(StaffTask, { foreignKey: 'createdBy', as: 'createdTasks' });
StaffTask.belongsTo(User, { foreignKey: 'createdBy', as: 'creator' });
Order.hasMany(StaffTask, { foreignKey: 'relatedOrderId', as: 'tasks' });
StaffTask.belongsTo(Order, { foreignKey: 'relatedOrderId', as: 'order' });

module.exports = {
  sequelize,
  User,
  Address,
  Category,
  Product,
  ProductImage,
  Service,
  Appointment,
  CartItem,
  WishlistItem,
  Order,
  OrderItem,
  Payment,
  ContactMessage,
  Review,
  StaffTask,
  StoreLocation
};
