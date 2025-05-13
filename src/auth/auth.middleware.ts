import { RequestHandler } from 'express';
import passport from "../config/passport";

export const authMiddleware: RequestHandler = (req, res, next) => {
    passport.authenticate(
                'jwt',
                { session: false },
                (err:any, user:any, info:any) => {
                    if (err) return next(err);
    
                    if (!user) {
                        // info.name === 'TokenExpiredError'
                        // info.message === 'jwt expired' or other JWT errors
                        let message = 'Unauthorized';
    
                        if (info && info.name === 'TokenExpiredError') {
                            message = 'Your access token has expired';
                        } else if (info && info.message) {
                            // e.g. "No auth token"
                            message = info.message;
                        }
    
                        return res.status(401).json({ message });
                    }
    
                    // success: attach user and continue
                    req.user = user;
                    next();
                }
            )(req, res, next);
}