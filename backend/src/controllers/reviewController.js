const asyncHandler = require('../utils/asyncHandler');
const { Review, Product, User } = require('../models');

exports.productReviews = asyncHandler(async (req, res) => {
  const reviews = await Review.findAll({
    where: { productId: req.params.productId, isApproved: true },
    include: [{ model: User, as: 'customer', attributes: ['id', 'name'] }],
    order: [['createdAt', 'DESC']]
  });
  res.json({ success: true, reviews });
});

exports.createReview = asyncHandler(async (req, res) => {
  const product = await Product.findByPk(req.params.productId);
  if (!product) {
    res.status(404);
    throw new Error('Product not found');
  }
  const [review, created] = await Review.findOrCreate({
    where: { productId: req.params.productId, userId: req.user.id },
    defaults: { rating: req.body.rating, comment: req.body.comment }
  });
  if (!created) {
    review.rating = req.body.rating;
    review.comment = req.body.comment;
    await review.save();
  }
  res.status(created ? 201 : 200).json({ success: true, review });
});

exports.listReviews = asyncHandler(async (req, res) => {
  const reviews = await Review.findAll({
    include: [
      { model: Product, as: 'product', attributes: ['id', 'name', 'sku'] },
      { model: User, as: 'customer', attributes: ['id', 'name', 'email'] }
    ],
    order: [['createdAt', 'DESC']]
  });
  res.json({ success: true, reviews });
});

exports.updateReview = asyncHandler(async (req, res) => {
  await Review.update(req.body, { where: { id: req.params.id } });
  const review = await Review.findByPk(req.params.id);
  res.json({ success: true, review });
});
