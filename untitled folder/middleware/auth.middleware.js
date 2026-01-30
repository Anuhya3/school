const jwt = require('jsonwebtoken');

function authenticateJWT(req, res, next) {
    const authHeader = req.header('Authorization');

    console.log("Auth Header:", authHeader);
    const token = authHeader && authHeader.split(' ')[1];

    if (!token) {
        console.log("No token provided");
        return res.status(401).json({ error: 'Access Denied: No Token Provided' });
    }
    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded;
    } catch (err) {
        console.log("Token verification failed:", err);
        return res.status(400).json({ error: 'Access Denied: Invalid Token' });
    }
    next();
}

module.exports = authenticateJWT;
