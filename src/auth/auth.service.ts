import passport from 'passport';

/**
 * Composite middleware for authentication flows
 */
export class AuthService {
    // Local strategy (username/password)
    static local = passport.authenticate('local', { session: false });

    // JWT strategy (token guard)
    static jwt = passport.authenticate('jwt', { session: false });


}