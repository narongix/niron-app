import pino, { stdSerializers } from 'pino';

const logger = pino({
  level: process.env.LOG_LEVEL ?? 
         (process.env.NODE_ENV === 'development' ? 'debug' : 'info'),

  // include pid + hostname so you know which process wrote the log
  base: { pid: true, hostname: true },

  // ISO timestamp for each log line
  timestamp: pino.stdTimeFunctions.isoTime,

  // serialize errors, requests, and responses
  serializers: {
    // full error object → { type, message, stack }
    err: stdSerializers.err,
    // pick any HTTP props you care about
    req: (req) => ({
      method: req.method,
      url: req.url,
      params: req.params,
      query: req.query,
      bodySize: req.raw ? req.raw.length : undefined
    }),
    res: stdSerializers.res
  },

  // pretty-print in dev, but keep structure so you can drop back to JSON
  transport: process.env.NODE_ENV === 'development'
    ? {
        target: 'pino-pretty',
        options: {
          colorize:   true,
          singleLine: true,
          ignore:     'pid,hostname',
          messageFormat: '{msg}'
        }
      }
    : undefined
});

export default logger;
