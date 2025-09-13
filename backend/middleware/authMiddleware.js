import jwt from 'jsonwebtoken';
import User from '../models/User.js';

// Middleware to protect routes that require authentication
const protect = async (req, res, next) => {
    let token;

    // Check if the token is present in the request headers
    if (
        req.headers.authorization &&
        req.headers.authorization.startsWith('Bearer')
    ) {
        try {
            // Get token from header (e.g., "Bearer eyJhbGci...")
            token = req.headers.authorization.split(' ')[1];

            // Verify the token using the JWT_SECRET
            const decoded = jwt.verify(token, process.env.JWT_SECRET);

            // Find the user by the ID from the token and attach it to the request object
            // This makes the user's info available in all protected routes
            req.user = await User.findById(decoded.id).select('-password');

            next(); // Proceed to the next function/controller
        } catch (error) {
            console.error(error);
            res.status(401);
            throw new Error('Not authorized, token failed');
        }
    }

    if (!token) {
        res.status(401);
        throw new Error('Not authorized, no token');
    }
};

// Middleware to restrict access to only 'Provider' roles
const provider = (req, res, next) => {
    if (req.user && req.user.role === 'Provider') {
        next(); // If user is a provider, proceed
    } else {
        res.status(401);
        throw new Error('Not authorized as a Provider');
    }
};


export { protect, provider };
