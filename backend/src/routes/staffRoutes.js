const router = require('express').Router();
const staff = require('../controllers/staffController');
const { protect, authorize } = require('../middleware/auth');

router.get('/tasks', protect, authorize('admin', 'staff'), staff.listTasks);
router.post('/tasks', protect, authorize('admin'), staff.createTask);
router.put('/tasks/:id', protect, authorize('admin', 'staff'), staff.updateTask);

module.exports = router;
