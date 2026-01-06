import logger from '../utils/logger.js'; 

const errorHandler = (err, req, res, next) => {
    // Log the Error Internally using logger.error()
    logger.error(`
        Error Path: ${req.method} ${req.originalUrl}
        Status Code: ${err.statusCode || 500}
        Message: ${err.message}
        Details: ${err.stack}
    `);

    const statusCode = err.statusCode || 500;
    // For production, never expose sensitive error details (like internal stack traces)
    const message = statusCode === 500 && process.env.NODE_ENV === 'production'
        ? 'An unexpected error occurred.'
        : err.message;

    //Send Response 
    res.status(statusCode).json({
        success: false,
        error: message,
    });
};

export default errorHandler; 