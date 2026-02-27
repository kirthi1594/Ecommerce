const express = require('express');
const { addReview, deleteReview } = require('../controllers/reviewController');
const { protect } = require('../middleware/authMiddleware');
const { adminOnly } = require('../middleware/adminMiddleware');

const router = express.Router();

router.post('/:productId', protect, addReview);
router.delete('/:productId/:reviewId', protect, adminOnly, deleteReview);

module.exports = router;
