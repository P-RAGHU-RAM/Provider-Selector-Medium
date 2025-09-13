import asyncHandler from 'express-async-handler';
import Item from '../models/Item.js';

// @desc    Upload one or more items
// @route   POST /api/items
// @access  Private/Provider
const uploadItems = asyncHandler(async (req, res) => {
    const itemsData = req.body;

    // Check if the body is an array and not empty
    if (!Array.isArray(itemsData) || itemsData.length === 0) {
        res.status(400);
        throw new Error('Invalid data format. Expected an array of items.');
    }

    const createdItems = [];

    // Loop through each item in the request array
    for (const itemData of itemsData) {
        const { name, attributes } = itemData;

        // Server-side validation for each item
        if (!name || typeof name !== 'string' || name.trim() === '') {
            res.status(400);
            throw new Error('Item name is required for all items.');
        }

        const item = new Item({
            name: name.trim(),
            attributes: attributes || {}, // Ensure attributes is an object
            uploadedBy: req.user._id, // From our auth middleware
            status: 'Available',
        });

        const createdItem = await item.save();
        createdItems.push(createdItem);
    }

    res.status(201).json(createdItems);
});


// @desc    Fetch all available items
// @route   GET /api/items
// @access  Private
const getAvailableItems = asyncHandler(async (req, res) => {
    const items = await Item.find({
        status: 'Available',
        // Exclude items uploaded by the current user
        uploadedBy: { $ne: req.user._id }
    }).populate('uploadedBy', 'name email mobile'); // Populate with provider details

    res.status(200).json(items);
});


export { uploadItems, getAvailableItems };

