const jwt = require('jsonwebtoken');

// A basic JWT authentication middleware
const auth = (req, res, next) => {
    // Get token from header
    const authHeader = req.header('Authorization');

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(401).json({ success: false, error: 'No token, authorization denied' });
    }

    const token = authHeader.split(' ')[1];

    try {
        // Verify token
        // In production, use standard env variable like process.env.JWT_SECRET
        const decoded = jwt.verify(token, process.env.JWT_SECRET || 'fallback_secret_key');

        // Add user from payload
        req.user = decoded.user;
        next();
    } catch (err) {
        res.status(401).json({ success: false, error: 'Token is not valid' });
    }
};

module.exports = auth;
