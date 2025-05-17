// src/middleware/validate.ts
import { Request, Response, NextFunction, RequestHandler } from 'express';
import { ZodSchema } from 'zod';

export function validateBody<T>(schema: ZodSchema<T>): RequestHandler {
  return (req, res, next) => {
    const result = schema.safeParse(req.body);
    if (!result.success) {
      const details = result.error.issues.map(issue => ({
        field: issue.path.join('.'),
        issue: issue.message,
      }));
      // send the error _and_ then return void (no Response return value)
      res.status(400).json({
        success: false,
        error: {
          code: 'INVALID_PAYLOAD',
          message: 'Request payload is invalid',
          details,
        },
      });
      return;    // <- this makes the function return void
    }
    req.body = result.data;
    next();      // also returns void
  };
}
