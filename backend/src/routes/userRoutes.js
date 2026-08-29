const router = require('express').Router();
const users = require('../controllers/userController');
const { protect, authorize } = require('../middleware/auth');

router.use(protect, authorize('admin'));
router.get('/', users.listUsers);
router.post('/staff', users.createStaff);
router.get('/:id', users.getUser);
router.put('/:id', users.updateUser);

module.exports = router;
