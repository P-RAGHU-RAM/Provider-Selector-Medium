import mongoose from 'mongoose';

// Define the schema for the Item model based on our final design
const itemSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
    },
    uploadedBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User', // A reference to the Provider who uploaded the item
        required: true,
    },
    attributes: {
        type: Map,
        of: String, // For storing dynamic attributes like "RAM": "16GB"
    },
    status: {
        type: String,
        required: true,
        enum: ['Available', 'Selected'],
        default: 'Available', // New items are always 'Available'
    },
});

const Item = mongoose.model('Item', itemSchema);

export default Item;

