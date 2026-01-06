const tokenBlacklist = {};

// Add a token to the blacklist with its remaining expiration time
const blacklistToken = (token, expirationInSeconds) => {
    // Key is the token, value is the expiration time 
    tokenBlacklist[token] = Date.now() / 1000 + expirationInSeconds; 
    
};

// Check if a token is blacklisted
const isTokenBlacklisted = (token) => {
    //check if the current time is past the expiration time stored
    return !!tokenBlacklist[token] && (tokenBlacklist[token] > Date.now() / 1000);
};

export { blacklistToken, isTokenBlacklisted };