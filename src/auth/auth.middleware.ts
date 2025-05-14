import { RequestHandler } from 'express';
import passport from "../config/passport";
import logger from '../config/pino';

export const authMiddleware: RequestHandler = (req, res, next) => {
    passport.authenticate(
        'jwt',
        { session: false },
        (err: any, user: any, info: any) => {
            if (err) return next(err);

            if (!user) {

                const key = info.message ?? 'Unauthorized';
                // console.log('key', key);
                const { code, message } = AuthErrorMap[key] || AuthErrorMap.Unauthorized;
                return res.status(401).json({ code, message });
            }

            // success: attach user and continue
            req.user = user;
            next();
        }
    )(req, res, next);
}


export const AuthErrorMap: Record<string, { code: string; message: string }> = {
    // thrown by jsonwebtoken when `exp` < now
    TokenExpiredError: {
        code: 'TOKEN_EXPIRED',
        message: 'Your access token has expired',
    },

    // thrown by jsonwebtoken when `nbf` > now
    NotBeforeError: {
        code: 'TOKEN_NOT_ACTIVE',
        message: 'Your access token is not active yet',
    },

    // any other JWT validation error:
    // malformed, bad signature, wrong audience/issuer, etc.
    JsonWebTokenError: {
        code: 'INVALID_TOKEN',
        message: 'Your access token is invalid',
    },

    // when no token is found in the request (e.g. no Bearer header)
    'No auth token': {
        code: 'NO_TOKEN_PROVIDED',
        message: 'No access token provided. Please login.',
    },

    // when no token is found in the request (e.g. no Bearer header)
    'jwt malformed': {
        code: 'TOKEN_MALFORMED',
        message: 'Invalid token format',
    },

    // fallback for any other 401 you might throw manually
    Unauthorized: {
        code: 'UNAUTHORIZED',
        message: 'Unauthorized',
    },
};
