import express from 'express';
import { createSelection, getMySelections } from '../controllers/selectionController.js';
import { protect, provider } from '../middleware/authMiddleware.js';

const router = express.Router();

// Route for a user to create a selection (claim items)
router.route('/').post(protect, createSelection);

// Route for a provider to view the items of theirs that have been selected
router.route('/my').get(protect, provider, getMySelections);


export default router;
