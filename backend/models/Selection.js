import mongoose from 'mongoose';

// The schema to record which user selected which items
const selectionSchema = new mongoose.Schema({
    selector: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User', // The user who made the selection
        required: true,
    },
    items: [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Item', // An array of the items they selected
        },
    ],
    // We can add a status here later if needed (e.g., Pending, Processed)
    // For now, the creation of this document is the record of selection.
});

const Selection = mongoose.model('Selection', selectionSchema);

export default Selection;
