import pino from 'pino';

const logger = pino({
  level: process.env.LOG_LEVEL
    ?? (process.env.NODE_ENV === 'development' ? 'debug' : 'info'),
  base: null,
  timestamp: false,
  transport: process.env.NODE_ENV === 'development'
    ? {
        target: 'pino-pretty',
        options: { colorize: true, singleLine: true, messageFormat: '{msg}' }
      }
    : undefined
});

export default logger;
