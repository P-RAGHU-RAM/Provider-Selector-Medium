// Package Imports
import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';

// Local Imports
import connectDB from './config/db.js';
import userRoutes from './routes/userRoutes.js';
import itemRoutes from './routes/itemRoutes.js';
import selectionRoutes from './routes/selectionRoutes.js'; // Import selection routes

// --- Initialization ---
dotenv.config(); // Load environment variables
connectDB(); // Connect to MongoDB
const app = express(); // Initialize Express app

// --- Middleware ---
app.use(cors()); // Enable Cross-Origin Resource Sharing
app.use(express.json()); // To parse JSON bodies

// --- API Routes ---
// Test route
app.get('/', (req, res) => {
    res.send('Server is running!');
});

// Use user routes for any request to '/api/users'
app.use('/api/users', userRoutes);

// Use the item routes for any request to '/api/items'
app.use('/api/items', itemRoutes);

// Use the selection routes
app.use('/api/selections', selectionRoutes);

// --- Server Startup ---
const PORT = process.env.PORT || 5000;
app.listen(PORT, () =>
    console.log(`Server is running successfully on http://localhost:${PORT}`)
);

