import passport from 'passport';
import jwt from 'jsonwebtoken';
import { Request } from 'express';
import { JWT_SECRET, REFRESH_TOKEN_EXPIRY_DAYS } from '../config/config';
import { User } from '../user/user.model';
import { RefreshTokenDAO } from './refreshToken.dao';
import logger from '../config/pino';
import { v4 as uuidv4 } from 'uuid';

export class AuthService {

  // your existing JWT guard can stay as-is:
  static jwt = passport.authenticate('jwt', { session: false, failWithError: true });

  // programmatic wrap of passport-local
  private static authenticateLocal(req: Request): Promise<User> {
    return new Promise((resolve, reject) => {
      passport.authenticate(
        'local',
        { session: false },
        (err: any, user: User, info: any) => {
          if (err) return reject(err);
          if (!user) return reject(new Error(info?.message || 'Invalid credentials'));
          resolve(user);
        }
      )(req, /*res*/ null as any, /*next*/ null as any);
    });
  }

  /** 
   * Called by your route: 
   * - runs the LocalStrategy 
   * - signs a JWT 
   * - returns `{ user, token }`
   */
  static async login(req: Request) {
    const user = await this.authenticateLocal(req);
    const accessToken = jwt.sign(
      { userId: user.id },
      JWT_SECRET!,
      { expiresIn: '15m' }
    );

    const refreshToken = uuidv4();
    const expiresAt = new Date(Date.now() + REFRESH_TOKEN_EXPIRY_DAYS * 24 * 60 * 60 * 1000);
    await RefreshTokenDAO.create(user.id, refreshToken, expiresAt);
    // console.log({ user, accessToken, refreshToken })
    logger.info(
      { userId: user.id, email: user.email },
      `User ${user.email} (ID: ${user.id}) has successfully logged in`
    );
    return { user, accessToken, refreshToken };
  }


  /** Refresh: given a valid refreshToken, revoke it & issue new pair */
  static async refresh(req: Request) {
    const { refreshToken } = req.body;
    const row = await RefreshTokenDAO.find(refreshToken);
    if (!row) throw new Error('Invalid or expired refresh token');

    // revoke old one
    await RefreshTokenDAO.revoke(refreshToken);

    // issue new tokens
    const accessToken = jwt.sign(
      { userId: row.user_id },
      JWT_SECRET!,
      { expiresIn: '15m' }
    );
    const newRefresh = uuidv4();
    const newExpires = new Date(Date.now() + REFRESH_TOKEN_EXPIRY_DAYS * 24 * 60 * 60 * 1000);
    await RefreshTokenDAO.create(row.user_id, newRefresh, newExpires);

    return { accessToken, refreshToken: newRefresh };
  }

  /** Logout: revoke the given refresh token */
  static async logout(req: Request) {
    const { refreshToken } = req.body;
    if (!refreshToken) throw new Error('Refresh token required');
    await RefreshTokenDAO.revoke(refreshToken);
  }
}
