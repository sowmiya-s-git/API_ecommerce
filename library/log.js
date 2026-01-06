import logger from '../utils/logger.js'; 

const requestLogger = (req, res, next) => {
    // Log the incoming request details
    logger.info(`Incoming Request: ${req.method} ${req.originalUrl}`);
    logger.debug(`Body: ${JSON.stringify(req.body)}`);
    logger.debug(`User: ${req.user ? req.user.id : 'Guest'}`);

    next();
};

export default requestLogger;