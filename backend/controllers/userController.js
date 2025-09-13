import User from '../models/User.js';
import generateToken from '../utils/generateToken.js';

// @desc    Register a new user
// @route   POST /api/users/register
// @access  Public
const registerUser = async (req, res) => {
    const { name, email, mobile, password, role } = req.body;

    try {
        const userExists = await User.findOne({
            $or: [{ email: email }, { mobile: mobile }],
        });

        if (userExists) {
            return res.status(400).json({ message: 'User with this email or mobile already exists' });
        }

        const user = await User.create({
            name,
            email,
            mobile,
            password,
            role,
        });

        if (user) {
            res.status(201).json({
                _id: user._id,
                name: user.name,
                email: user.email,
                mobile: user.mobile,
                role: user.role,
            });
        } else {
            res.status(400).json({ message: 'Invalid user data' });
        }
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
};

// @desc    Auth user & get token
// @route   POST /api/users/login
// @access  Public
const loginUser = async (req, res) => {
    const { emailOrMobile, password } = req.body;

    // --- FIX: Trim whitespace from the input ---
    const trimmedEmailOrMobile = emailOrMobile.trim();

    try {
        const user = await User.findOne({
            $or: [{ email: trimmedEmailOrMobile }, { mobile: trimmedEmailOrMobile }],
        });

        if (user && (await user.matchPassword(password))) {
            res.json({
                _id: user._id,
                name: user.name,
                email: user.email,
                mobile: user.mobile,
                role: user.role,
                token: generateToken(user._id),
            });
        } else {
            res.status(401).json({ message: 'Invalid email, mobile, or password' });
        }
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
};

export { registerUser, loginUser };

