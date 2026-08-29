require('dotenv').config();
const bcrypt = require('bcryptjs');
const {
  sequelize,
  User,
  Address,
  Category,
  Product,
  ProductImage,
  Service,
  StoreLocation,
  StaffTask,
  ContactMessage,
  Review
} = require('../models');
const slugify = require('../utils/slugify');

const productImage = (label, bg = 'd8a74f') =>
  `https://placehold.co/900x700/${bg}/101828?text=${encodeURIComponent(label)}`;

async function seed() {
  await sequelize.authenticate();
  await sequelize.sync({ force: true });

  const password = await bcrypt.hash('password123', 10);
  const [admin, staff, customer] = await Promise.all([
    User.create({ name: 'Aarohi Admin', email: 'admin@jewel.com', phone: '+91 9876500001', password, role: 'admin' }),
    User.create({ name: 'Rohan Staff', email: 'staff@jewel.com', phone: '+91 9876500002', password, role: 'staff' }),
    User.create({ name: 'Priya Customer', email: 'customer@jewel.com', phone: '+91 9876500003', password, role: 'customer' })
  ]);

  await Address.create({
    userId: customer.id,
    type: 'home',
    line1: 'Plot 18, Silk Road Colony',
    line2: 'Near Cidco Bus Stand',
    city: 'Aurangabad',
    state: 'Maharashtra',
    pincode: '431001',
    isDefault: true
  });

  const categoryData = [
    ['Rings', 'Diamond and gold rings for daily wear and occasions'],
    ['Necklaces', 'Premium necklace sets and pendants'],
    ['Earrings', 'Elegant studs, jhumkas and hoops'],
    ['Bangles', 'Traditional and modern bangles'],
    ['Bridal', 'Complete bridal jewellery sets']
  ];
  const categories = {};
  for (const [name, description] of categoryData) {
    categories[name] = await Category.create({ name, slug: slugify(name), description, image: productImage(name, 'f6e8c8') });
  }

  const productData = [
    { category: 'Rings', name: 'Aurora Diamond Ring', sku: 'RNG-DIA-001', metalType: 'diamond', purity: '18K', gemstone: 'Diamond', weight: 3.6, price: 42500, makingCharges: 3200, discountPercent: 5, stock: 8, isFeatured: true, color: 'f4c2c2' },
    { category: 'Necklaces', name: 'Royal Polki Necklace', sku: 'NCK-PLK-002', metalType: 'gold', purity: '22K', gemstone: 'Polki', weight: 31.2, price: 185000, makingCharges: 12500, discountPercent: 3, stock: 4, isFeatured: true, color: 'd8a74f' },
    { category: 'Earrings', name: 'Emerald Drop Earrings', sku: 'EAR-EMR-003', metalType: 'gemstone', purity: '18K', gemstone: 'Emerald', weight: 7.9, price: 58600, makingCharges: 4600, discountPercent: 8, stock: 12, isFeatured: true, color: '85b79d' },
    { category: 'Bangles', name: 'Classic Temple Bangles', sku: 'BNG-TMP-004', metalType: 'gold', purity: '22K', gemstone: null, weight: 22.5, price: 142000, makingCharges: 9500, discountPercent: 0, stock: 6, isFeatured: false, color: 'f6d365' },
    { category: 'Bridal', name: 'Maharani Bridal Set', sku: 'BRD-MHR-005', metalType: 'gold', purity: '22K', gemstone: 'Ruby', weight: 58.4, price: 345000, makingCharges: 25000, discountPercent: 4, stock: 2, isFeatured: true, color: 'c47f7f' },
    { category: 'Rings', name: 'Minimal Gold Band', sku: 'RNG-GLD-006', metalType: 'gold', purity: '22K', gemstone: null, weight: 2.1, price: 18900, makingCharges: 1200, discountPercent: 0, stock: 20, isFeatured: false, color: 'f8de7e' }
  ];

  const products = [];
  for (const item of productData) {
    const product = await Product.create({
      categoryId: categories[item.category].id,
      name: item.name,
      slug: slugify(item.name),
      sku: item.sku,
      metalType: item.metalType,
      purity: item.purity,
      gemstone: item.gemstone,
      weight: item.weight,
      price: item.price,
      makingCharges: item.makingCharges,
      discountPercent: item.discountPercent,
      stock: item.stock,
      isFeatured: item.isFeatured,
      description: `${item.name} crafted with certified purity, hallmark quality and elegant finishing.`,
      careInstructions: 'Keep away from perfume and chemicals. Store in a soft pouch after use.'
    });
    products.push(product);
    await ProductImage.bulkCreate([
      { productId: product.id, url: productImage(item.name, item.color), alt: item.name, sortOrder: 0, isPrimary: true },
      { productId: product.id, url: productImage(`${item.name} Detail`, 'fff3d7'), alt: `${item.name} detail`, sortOrder: 1 }
    ]);
  }

  await Service.bulkCreate([
    { name: 'Custom Jewellery Design', type: 'custom_design', description: 'Create your own ring, pendant or bridal set with designer consultation.', priceFrom: 2500, durationMinutes: 60, image: productImage('Custom Design', 'f4c2c2') },
    { name: 'Jewellery Repair', type: 'repair', description: 'Chain repair, stone setting, polish and size adjustment.', priceFrom: 499, durationMinutes: 45, image: productImage('Repair', 'd7eef2') },
    { name: 'Gold Exchange', type: 'exchange', description: 'Transparent valuation and exchange for certified jewellery.', priceFrom: 0, durationMinutes: 30, image: productImage('Gold Exchange', 'f9df74') },
    { name: 'Cleaning and Polishing', type: 'cleaning', description: 'Professional cleaning and shine restoration for your ornaments.', priceFrom: 299, durationMinutes: 30, image: productImage('Cleaning', 'e4d7ff') },
    { name: 'Jewellery Appraisal', type: 'appraisal', description: 'Get valuation assistance and purchase guidance.', priceFrom: 999, durationMinutes: 40, image: productImage('Appraisal', 'ccebd9') }
  ]);

  await StoreLocation.create({
    name: 'Aurum Palace Jewellery - Main Store',
    address: 'Shop 12, Prozone Road, Cidco, Aurangabad',
    city: 'Aurangabad',
    state: 'Maharashtra',
    pincode: '431001',
    phone: '+91 98765 43210',
    email: 'hello@aurumpalace.com',
    latitude: 19.8762,
    longitude: 75.3433,
    openingHours: { monSat: '10:30 AM - 8:30 PM', sunday: '11:00 AM - 6:00 PM' },
    isPrimary: true
  });

  await StaffTask.create({ assignedTo: staff.id, createdBy: admin.id, title: 'Verify bridal set stock', description: 'Confirm all bridal display pieces are tagged and available.', type: 'stock_check', status: 'todo', dueDate: new Date() });
  await ContactMessage.create({ name: 'Sneha Patil', email: 'sneha@example.com', phone: '+91 90000 11111', subject: 'Custom ring enquiry', message: 'I want a custom engagement ring appointment.' });
  await Review.create({ productId: products[0].id, userId: customer.id, rating: 5, comment: 'Beautiful ring and excellent finishing!' });

  console.log('Seed complete. Login with admin@jewel.com / staff@jewel.com / customer@jewel.com and password password123');
  await sequelize.close();
}

seed().catch(async (error) => {
  console.error(error);
  await sequelize.close();
  process.exit(1);
});
