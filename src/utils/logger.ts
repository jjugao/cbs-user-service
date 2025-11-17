import winston, { createLogger, transports, format } from 'winston';
import config from '../config';

const { combine, timestamp, printf, colorize } = format;

const customLevels = {
    levels: {
        fatal: 0,
        error: 1,
        warn: 2,
        info: 3,
        debug: 4,
    },
    colors: {
        fatal: 'red',
        error: 'red',
        warn: 'yellow',
        info: 'cyan',
        debug: 'green',
    },
};

// Add custom colors to Winston
winston?.addColors(customLevels.colors);

// Custom format for logs
const logFormat = printf(({ level, message, timestamp }) => {
    return timestamp + ' [' + level + ']: ' + message;
});

const logger = createLogger({
    level: config.env === 'production' ? 'error' : 'debug',
    format: combine(
        timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
        colorize({ all: true }),
        logFormat
    ),
    transports: [
        new transports.Console()
    ],
});

export default logger;
