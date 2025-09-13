import express from 'express';
// Correctly import uploadItems (plural)
import { uploadItems, getAvailableItems } from '../controllers/itemController.js';
import { protect, provider } from '../middleware/authMiddleware.js';

const router = express.Router();

router.route('/')
    // Correctly use uploadItems (plural)
    .post(protect, provider, uploadItems)
    .get(protect, getAvailableItems);

export default router;

