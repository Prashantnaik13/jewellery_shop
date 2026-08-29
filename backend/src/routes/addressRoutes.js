const router = require('express').Router();
const addresses = require('../controllers/addressController');
const { protect } = require('../middleware/auth');

router.use(protect);
router.get('/', addresses.myAddresses);
router.post('/', addresses.saveAddress);
router.put('/:id', addresses.updateAddress);
router.delete('/:id', addresses.deleteAddress);

module.exports = router;
