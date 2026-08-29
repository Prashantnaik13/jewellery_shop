const router = require('express').Router();
const categories = require('../controllers/categoryController');
const { protect, authorize } = require('../middleware/auth');

router.get('/', categories.listCategories);
router.post('/', protect, authorize('admin'), categories.createCategory);
router.put('/:id', protect, authorize('admin'), categories.updateCategory);
router.delete('/:id', protect, authorize('admin'), categories.deleteCategory);

module.exports = router;
