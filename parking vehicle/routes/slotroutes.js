const express = require('express');
const { getSlots, addSlot } = require('../controllers/slotController');
const { protect } = require('../middleware/authMiddleware');
const router = express.Router();

router.get('/', getSlots);
router.post('/', protect, addSlot);

module.exports = router;
