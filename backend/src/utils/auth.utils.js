import jwt from 'jsonwebtoken';

export const generateTokenAndSetCookie = (res, userId) => {
    const token = jwt.sign({ userId }, process.env.JWT_SECRET, {
        expiresIn: '15d',
    });

    res.cookie('jwt-linkedin', token, {
        httpOnly: true, // Prevents XSS attacks
        maxAge: 15 * 24 * 60 * 60 * 1000, // 15 days in milliseconds
        sameSite: 'lax', // Lax is better for localhost with different ports
        secure: process.env.NODE_ENV === 'production',
    });

    return token;
};
