const router = require('express').Router();
const dashboard = require('../controllers/dashboardController');
const { protect, authorize } = require('../middleware/auth');

router.get('/admin', protect, authorize('admin'), dashboard.adminDashboard);
router.get('/staff', protect, authorize('staff'), dashboard.staffDashboard);
router.get('/customer', protect, authorize('customer'), dashboard.customerDashboard);

module.exports = router;
