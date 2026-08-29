const router = require('express').Router();
const services = require('../controllers/serviceController');
const { protect, authorize } = require('../middleware/auth');

router.get('/', services.listServices);
router.post('/', protect, authorize('admin'), services.createService);
router.put('/:id', protect, authorize('admin'), services.updateService);
router.delete('/:id', protect, authorize('admin'), services.deleteService);

module.exports = router;
