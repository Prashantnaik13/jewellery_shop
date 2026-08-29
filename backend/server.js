require('dotenv').config();

const express = require('express');
const cors = require('cors');

const { sequelize } = require('./src/models');
const { notFound, errorHandler } = require('./src/middleware/errorHandler');

const authRoutes = require('./src/routes/authRoutes');
const userRoutes = require('./src/routes/userRoutes');
const addressRoutes = require('./src/routes/addressRoutes');
const categoryRoutes = require('./src/routes/categoryRoutes');
const productRoutes = require('./src/routes/productRoutes');
const serviceRoutes = require('./src/routes/serviceRoutes');
const appointmentRoutes = require('./src/routes/appointmentRoutes');
const cartRoutes = require('./src/routes/cartRoutes');
const wishlistRoutes = require('./src/routes/wishlistRoutes');
const orderRoutes = require('./src/routes/orderRoutes');
const paymentRoutes = require('./src/routes/paymentRoutes');
const contactRoutes = require('./src/routes/contactRoutes');
const reviewRoutes = require('./src/routes/reviewRoutes');
const staffRoutes = require('./src/routes/staffRoutes');
const storeRoutes = require('./src/routes/storeRoutes');
const dashboardRoutes = require('./src/routes/dashboardRoutes');

const app = express();
const PORT = Number(process.env.PORT || 5000);

app.use(cors({
  origin: process.env.CLIENT_URL ? process.env.CLIENT_URL.split(',') : true,
  credentials: true
}));

app.use(express.json({ limit: process.env.BODY_LIMIT || '2mb' }));
app.use(express.urlencoded({ extended: true, limit: process.env.BODY_LIMIT || '2mb' }));

app.get('/api/health', (_req, res) => {
  res.json({
    success: true,
    message: 'Aurum Palace Jewellery API is running',
    time: new Date().toISOString()
  });
});

app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/addresses', addressRoutes);
app.use('/api/categories', categoryRoutes);
app.use('/api/products', productRoutes);
app.use('/api/services', serviceRoutes);
app.use('/api/appointments', appointmentRoutes);
app.use('/api/cart', cartRoutes);
app.use('/api/wishlist', wishlistRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/payments', paymentRoutes);
app.use('/api/contact', contactRoutes);
app.use('/api/reviews', reviewRoutes);
app.use('/api/staff', staffRoutes);
app.use('/api/store', storeRoutes);
app.use('/api/dashboard', dashboardRoutes);

app.use(notFound);
app.use(errorHandler);

async function startServer() {
  try {
    await sequelize.authenticate();
    console.log('✅ MySQL connected');

    /**
     * Faster startup:
     * AUTO_SYNC=true will run safe sync only.
     * Use DB_SYNC_MODE=alter only when you intentionally need table alteration.
     */
    if (process.env.AUTO_SYNC === 'true') {
      const mode = process.env.DB_SYNC_MODE || 'safe';
      const syncOptions =
        mode === 'alter'
          ? { alter: true }
          : mode === 'force'
            ? { force: true }
            : {};

      await sequelize.sync(syncOptions);
      console.log(`✅ Sequelize synced (${mode})`);
    }

    app.listen(PORT, '0.0.0.0', () => {
      console.log(`✅ Aurum Palace API listening on ${PORT}`);
    });
  } catch (error) {
    console.error('❌ Server startup failed:', error.message);
    process.exit(1);
  }
}

startServer();