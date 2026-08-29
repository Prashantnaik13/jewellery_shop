const router = require('express').Router();
const products = require('../controllers/productController');
const reviews = require('../controllers/reviewController');
const { protect, authorize } = require('../middleware/auth');

router.get('/', products.listProducts);
router.get('/:id', products.getProduct);
router.post('/', protect, authorize('admin'), products.createProduct);
router.put('/:id', protect, authorize('admin'), products.updateProduct);
router.delete('/:id', protect, authorize('admin'), products.deleteProduct);
router.get('/:productId/reviews', reviews.productReviews);
router.post('/:productId/reviews', protect, authorize('customer'), reviews.createReview);

module.exports = router;
