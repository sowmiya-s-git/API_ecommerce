const rateLimit = require('express-rate-limit');

// General limit for most endpoints
export const apiLimiter = rateLimit({
    windowMs: 1 * 60 * 1000,
    limit: 100,
    standardHeaders: 'draft-7',
    legacyHeaders: false,
    message: {
        status: 429,
        message: "Too many requests, please try again later."
    }
});

// Stricter limit for account creation
// export const authLimiter = rateLimit({
//     windowMs: 60 * 60 * 1000, // 1 hour
//     limit: 10, 
//     message: "Too many accounts created from this IP, please try again after an hour."
// });