const router = require('express').Router();
const contacts = require('../controllers/contactController');
const { protect, authorize } = require('../middleware/auth');

router.post('/', contacts.createMessage);
router.get('/', protect, authorize('admin', 'staff'), contacts.listMessages);
router.put('/:id', protect, authorize('admin', 'staff'), contacts.updateMessage);

module.exports = router;
