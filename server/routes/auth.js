import express from 'express';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';

const router = express.Router();

// Generate JWT Token
const generateToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET, {
        expiresIn: '30d'
    });
};

// @route   POST /api/auth/register
// @desc    Register new staff user
// @access  Public
router.post('/register', async (req, res) => {
    try {
        const { name, email, password, department, walletAddress } = req.body;

        // Check if user exists
        const userExists = await User.findOne({ email });
        if (userExists) {
            return res.status(400).json({ message: 'User already exists' });
        }

        // Generate staff ID
        const staffId = 'STAFF' + Date.now().toString().slice(-6);

        // Create user
        const user = await User.create({
            name,
            email,
            password,
            role: 'staff',
            staffId,
            department,
            walletAddress
        });

        if (user) {
            res.status(201).json({
                _id: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
                staffId: user.staffId,
                token: generateToken(user._id)
            });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// @route   POST /api/auth/login
// @desc    Authenticate user & get token
// @access  Public
router.post('/login', async (req, res) => {
    try {
        const { email, rollNumber, password } = req.body;

        // Find user by email or roll number
        const user = await User.findOne({
            $or: [{ email }, { rollNumber }]
        });

        if (user && (await user.comparePassword(password))) {
            res.json({
                _id: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
                rollNumber: user.rollNumber,
                staffId: user.staffId,
                course: user.course,
                branch: user.branch,
                createdAt: user.createdAt,
                token: generateToken(user._id)
            });
        } else {
            res.status(401).json({ message: 'Invalid credentials' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// @route   POST /api/auth/login-wallet
// @desc    Authenticate user via Wallet
// @access  Public
router.post('/login-wallet', async (req, res) => {
    try {
        const { walletAddress } = req.body;

        if (!walletAddress) {
            return res.status(400).json({ message: 'Wallet address required' });
        }

        // Find user by wallet address (case insensitive)
        const user = await User.findOne({ 
            walletAddress: { $regex: new RegExp(`^${walletAddress}$`, 'i') } 
        });

        if (user) {
            res.json({
                _id: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
                rollNumber: user.rollNumber,
                staffId: user.staffId,
                course: user.course,
                branch: user.branch,
                createdAt: user.createdAt,
                token: generateToken(user._id)
            });
        } else {
            res.status(401).json({ message: 'Wallet not linked to any account' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// @route   GET /api/auth/me
// @desc    Get current user
// @access  Private
router.get('/me', async (req, res) => {
    try {
        const token = req.headers.authorization?.split(' ')[1];
        if (!token) {
            return res.status(401).json({ message: 'No token provided' });
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        const user = await User.findById(decoded.id).select('-password');

        res.json(user);
    } catch (error) {
        res.status(401).json({ message: 'Not authorized' });
    }
});

// @route   DELETE /api/auth/me
// @desc    Delete current user account
// @access  Private
router.delete('/me', async (req, res) => {
    try {
        const token = req.headers.authorization?.split(' ')[1];
        if (!token) return res.status(401).json({ message: 'No token provided' });

        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        await User.findByIdAndDelete(decoded.id);

        res.json({ message: 'Account deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Failed to delete account' });
    }
});

// @route   PUT /api/auth/me
// @desc    Update current user profile
// @access  Private
router.put('/me', async (req, res) => {
    try {
        const token = req.headers.authorization?.split(' ')[1];
        if (!token) return res.status(401).json({ message: 'No token provided' });

        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        const { name, email, department, walletAddress } = req.body;

        const user = await User.findById(decoded.id);
        if (!user) return res.status(404).json({ message: 'User not found' });

        user.name = name || user.name;
        user.email = email || user.email;
        user.department = department || user.department;
        user.walletAddress = walletAddress || user.walletAddress;

        await user.save();

        res.json({
            _id: user._id,
            name: user.name,
            email: user.email,
            role: user.role,
            staffId: user.staffId,
            department: user.department,
            walletAddress: user.walletAddress,
            token: generateToken(user._id) // Return new token in case info changed
        });
    } catch (error) {
        res.status(500).json({ message: 'Failed to update profile' });
    }
});

// @route   POST /api/auth/forgot-password
// @desc    Direct Password Reset (Demo Mode)
// @access  Public
router.post('/forgot-password', async (req, res) => {
    try {
        const { email, newPassword } = req.body;
        
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        // Update password (pre-save hook will hash it)
        user.password = newPassword;
        await user.save();

        res.json({ message: 'Password updated successfully! You can now login.' });
    } catch (error) {
        res.status(500).json({ message: 'Failed to reset password' });
    }
});

export default router;
