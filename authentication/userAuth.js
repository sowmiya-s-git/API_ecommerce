// import redisClient from './redisConfig.js';
// import jwt from "jsonwebtoken";

// const checkBlacklist = async (req, res, next) => {
//     try {
//         const token = req.headers.authorization.split(' ')[1];
//         const decoded = jwt.decode(token);

//         // Check if this specific Token ID (jti) is in Redis
//         const isBlacklisted = await redisClient.get(`bl_${decoded.jti}`);
        
//         if (isBlacklisted) {
//             return res.status(401).json({ message: "User logged out, token is no longer valid." });
//         }

//         next();
//     } catch (err) {
//         res.status(401).json({ message: "Authentication failed" });
//     }
// };

const authMiddleware = (req, res, next) => {
    const authHeader = req.headers.authorization;

    // Check if authorization header exists & is in correct format
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
        return res.status(401).json({ 
            message: "Access denied. Token missing." 
        });
    }

    const token = authHeader.split(" ")[1]; // Extract the token

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        // Attach userId to request for further processing in routes
        req.userId = decoded.userId;

        next();

    } catch (error) {
        return res.status(403).json({ 
            message: "Access Denied - Unauthorized user/Expired token", 
            error: error.message 
        });
    }
};

export default authMiddleware;
