// src/middleware/authorizePolicy.ts
// import { Request, Response, NextFunction } from 'express';
import { RequestHandler } from 'express';
import { defineAbilityFor } from './ability';


export const authorizePolicy = (action: string, subject: string): RequestHandler => {
    return (req: any, res: any, next: any) => {
        const ability = defineAbilityFor((req as any).user);

        if (!ability.can(action, subject)) {
            // Send 403 and exit the middleware without returning a Response object
            res.status(403).json({ 
                message: 'You do not have permission to perform this action.', 
                CODE: 'UNAUTHORIZED',
            });
            return;  // implicitly void
        }

        next();    // allow the request through
    };
};
