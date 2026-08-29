const router = require('express').Router();
const appointments = require('../controllers/appointmentController');
const { protect, authorize } = require('../middleware/auth');

router.post('/', protect, authorize('customer'), appointments.bookAppointment);
router.get('/mine', protect, authorize('customer'), appointments.myAppointments);
router.get('/', protect, authorize('admin', 'staff'), appointments.listAppointments);
router.put('/:id', protect, authorize('admin', 'staff'), appointments.updateAppointment);

module.exports = router;
