const express = require('express');
const router = express.Router();
const { getProducts, getProductById, seedProducts, toggleLikeProduct, getLikedProducts } = require('../controllers/productController');
const { protect } = require('../middleware/auth');

router.route('/').get(getProducts);
router.route('/seed').post(seedProducts);
router.route('/liked').get(protect, getLikedProducts);
router.route('/:id').get(getProductById);
router.route('/:id/like').post(protect, toggleLikeProduct);

module.exports = router;
