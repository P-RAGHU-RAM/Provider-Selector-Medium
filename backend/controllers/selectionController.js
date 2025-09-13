import Selection from '../models/Selection.js';
import Item from '../models/Item.js';

// @desc    Create a new selection
// @route   POST /api/selections
// @access  Private
const createSelection = async (req, res) => {
    try {
        const { itemIds } = req.body; // Expect an array of item IDs

        if (!itemIds || itemIds.length === 0) {
            res.status(400);
            throw new Error('No items selected');
        }

        // Create the new selection record
        const selection = new Selection({
            selector: req.user._id, // Logged-in user's ID from 'protect' middleware
            items: itemIds,
        });

        const createdSelection = await selection.save();

        // IMPORTANT: Update the status of each selected item
        await Item.updateMany(
            { _id: { $in: itemIds } }, // Find all items whose ID is in the itemIds array
            { $set: { status: 'Selected' } } // Set their status to 'Selected'
        );

        res.status(201).json(createdSelection);
    } catch (error) {
        res.status(res.statusCode || 500).json({ message: error.message });
    }
};

// @desc    Get selections for the logged-in provider
// @route   GET /api/selections
// @access  Private/Provider
const getMySelections = async (req, res) => {
    try {
        // Find items that were uploaded by the logged-in provider and are 'Selected'
        const selectedItems = await Item.find({
            uploadedBy: req.user._id,
            status: 'Selected'
        }).populate('name attributes'); // We can add more details if needed

        // To make it more useful, we want to know WHO selected the item.
        // Let's find the selection documents that contain these items.
        const selections = await Selection.find({ 'items': { $in: selectedItems.map(i => i._id) } })
            .populate('selector', 'name email mobile')
            .populate('items', 'name attributes');

        res.json(selections);

    } catch (error) {
        res.status(res.statusCode || 500).json({ message: error.message });
    }
};


export { createSelection, getMySelections };
