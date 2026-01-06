import { createLogger, format, transports } from 'winston';

const { combine, timestamp, printf, errors } = format; 

const logFormat = printf(({ level, message, timestamp: ts, stack }) => {
  // If a stack trace exists (meaning it's an error), include it
  return `${ts} [${level.toUpperCase()}]: ${message}${stack ? '\n' + stack : ''}`;
});

const logger = createLogger({
  level: 'info', // Set the default log level
  format: combine(
    timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
    errors({ stack: true }), // Capture stack traces
    logFormat
  ),
  transports: [
    // Console transport for development
    new transports.Console(),
    // File transport for production/long-term storage
    new transports.File({ filename: 'logs/error.log', level: 'error' }),
    new transports.File({ filename: 'logs/combined.log' }),
  ],
});

export default logger; 