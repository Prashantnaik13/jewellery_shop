const router = require('express').Router();
const store = require('../controllers/storeController');
const { protect, authorize } = require('../middleware/auth');

router.get('/locations', store.listLocations);
router.post('/locations', protect, authorize('admin'), store.createLocation);
router.put('/locations/:id', protect, authorize('admin'), store.updateLocation);
router.delete('/locations/:id', protect, authorize('admin'), store.deleteLocation);

module.exports = router;
