import User from '../models/user.model.js';
import { generateTokenAndSetCookie } from '../utils/auth.utils.js';

export const signup = async (req, res) => {
    try {
        const { name, username, email, password } = req.body;

        if (!name || !username || !email || !password) {
            return res.status(400).json({ message: 'All fields are required' });
        }

        const emailExists = await User.findOne({ email });
        if (emailExists) {
            return res.status(400).json({ message: 'Email already exists' });
        }

        const usernameExists = await User.findOne({ username });
        if (usernameExists) {
            return res.status(400).json({ message: 'Username already exists' });
        }

        if (password.length < 6) {
            return res.status(400).json({ message: 'Password must be at least 6 characters' });
        }

        const newUser = new User({
            name,
            email,
            password,
            username
        });

        if (newUser) {
            generateTokenAndSetCookie(res, newUser._id);
            await newUser.save();

            // Create a version of the user object without the password
            const userResponse = newUser.toObject();
            delete userResponse.password;

            res.status(201).json(userResponse);
        } else {
            res.status(400).json({ message: 'Invalid user data' });
        }
    } catch (error) {
        console.error('Error in signup controller', error.message);
        res.status(500).json({ message: 'Internal Server Error' });
    }
};

export const login = async (req, res) => {
    try {
        const { username, password } = req.body;

        // Check if user exists
        const user = await User.findOne({ username });
        if (!user) {
            return res.status(400).json({ message: 'Invalid credentials' });
        }

        // Check if password is correct
        const isPasswordCorrect = await user.comparePassword(password);
        if (!isPasswordCorrect) {
            return res.status(400).json({ message: 'Invalid credentials' });
        }

        generateTokenAndSetCookie(res, user._id);

        // Success response (excluding password)
        const userResponse = user.toObject();
        delete userResponse.password;

        res.status(200).json(userResponse);
    } catch (error) {
        console.error('Error in login controller:', error);
        res.status(500).json({ message: error.message || 'Internal Server Error' });
    }
};

export const logout = (req, res) => {
    try {
        res.cookie('jwt-linkedin', '', { maxAge: 0 });
        res.status(200).json({ message: 'Logged out successfully' });
    } catch (error) {
        console.error('Error in logout controller', error.message);
        res.status(500).json({ message: 'Internal Server Error' });
    }
};

export const getCurrentUser = async (req, res) => {
    try {
        if (!req.user) {
            return res.status(401).json({ message: "Not authenticated" });
        }
        res.status(200).json(req.user);
    } catch (error) {
        console.error('Error in getCurrentUser controller:', error);
        res.status(500).json({ message: 'Internal Server Error' });
    }
};
