import { Router, Request, Response } from 'express';
import userController from '../controllers/user.controller';
// import { JWT_SECRET } from '../config';

const router = Router();

// still use your existing register handler
router.post('/register', userController.register.bind(userController));

// login with Passport’s LocalStrategy
router.post(
  '/login',
  // 1) Passport runs the LocalStrategy, attaches user to req.user
  passport.authenticate('local', { session: false }),
  // 2) this handler only runs on successful auth
  (req: Request, res: Response) => {
    const user = (req as any).user;      // the User object from your DAO
    const token = jwt.sign(
      { userId: user.id },
      process.env.JWT_SECRET!,
      { expiresIn: '1h' }
    );
    res.json({ user, token });
  }
);

export default router;
