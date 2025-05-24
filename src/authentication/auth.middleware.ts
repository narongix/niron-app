import { RequestHandler } from 'express';
import passport from "../config/passport";
import logger from '../config/pino';

export const authMiddleware: RequestHandler = (req, res, next) => {

    // ─── DEV BYPASS ──────────────────────────────────────────────
    if (
        process.env.NODE_ENV === 'development' &&
        req.header('X-NoAuth') === 'true'
    ) {
        // pretend they’re logged in as user #1 with admin rights:
        (req as any).user = { id: 1, roles: [{ role: 'admin' }] };
        return next();
    }
    // ─── NORMAL AUTH FLOW ────────────────────────────────────────
    // e.g. passport.authenticate('jwt', …)(req, res, next)
    // or whatever your existing code does
    passport.authenticate(
        'jwt',
        { session: false },
        (err: any, user: any, info: any) => {
            if (err) return next(err);

            if (!user) {

                const key = info.message ?? 'Unauthorized';

                const { code, message } = AuthErrorMap[key] || AuthErrorMap.Unauthorized;
                logger.warn({ error: info }, `Auth error: ${key}`);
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
    'jwt expired': {
        code: 'TOKEN_EXPIRED',
        message: 'Your access token has expired',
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
