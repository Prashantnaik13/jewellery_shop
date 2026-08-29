const router = require('express').Router();
const reviews = require('../controllers/reviewController');
const { protect, authorize } = require('../middleware/auth');

router.get('/', protect, authorize('admin'), reviews.listReviews);
router.put('/:id', protect, authorize('admin'), reviews.updateReview);

module.exports = router;
