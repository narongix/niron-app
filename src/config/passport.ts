
//passport.ts
import passport from 'passport';
import { Strategy as LocalStrategy } from 'passport-local';
import { ExtractJwt, Strategy as JwtStrategy, StrategyOptions as JwtOptions } from 'passport-jwt';
import bcrypt from 'bcrypt';
import { UserDAO } from '../user/user.dao';
// import { JWT_SECRET } from '../config';

// Ensure the JWT secret is defined at startup
const JWT_SECRET = process.env.JWT_SECRET;


// Ensure the JWT secret is defined at startup
if (!JWT_SECRET) {
    throw new Error('Missing JWT_SECRET environment variable');
}

// 🛡️ Local Strategy (username/password) for login
passport.use(
    new LocalStrategy(
        {
            usernameField: 'email',     // field in req.body
            passwordField: 'password',  // field in req.body
            session: false,
        },
        async (email, password, done) => {
            try {
                const user = await UserDAO.findByEmail(email);
                if (!user) {
                    return done(null, false, { message: 'Incorrect email.' });
                }
                const match = await bcrypt.compare(password, user.password_hash);
                if (!match) {
                    return done(null, false, { message: 'Incorrect password.' });
                }
                return done(null, user);
            } catch (err) {
                return done(err);
            }
        }
    )
);

// 🗝️ JWT Strategy for protected routes
const jwtOpts: JwtOptions = {
    jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
    secretOrKey: JWT_SECRET!,         // ensure it's defined in config
};

passport.use(
    new JwtStrategy(jwtOpts, async (payload, done) => {
        try {
            const user = await UserDAO.findById(payload.userId);
            if (!user) {
                console.log('User not found');
                return done(null, false);
            }
            return done(null, user);
        } catch (err) {
            return done(err, false);
        }
    })
);

export default passport;
