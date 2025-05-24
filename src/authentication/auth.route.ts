import { Router, Request, Response } from 'express';
import userController from '../user/user.controller';
import { AuthService } from './auth.service';
import { authMiddleware } from './auth.middleware';
import { validateBody } from '../middlwares/validate';
// import { registerSchema } from '../schema/register.schema';
// import { registerUserSchema } from '@my-org/schemas';
import {registerUserSchema} from '../schema/src/index';


import logger from '../config/pino';

const router = Router();

// still public registration:
router.post('/register',

  validateBody(registerUserSchema),
  userController.register.bind(userController));

// now login is just one clean async handler:
router.post('/login', async (req: Request, res: Response) => {
  try {
    const { user, accessToken, refreshToken } = await AuthService.login(req);
    // console.log({ user, accessToken, refreshToken })
    logger.info(
      { userId: user.id, email: user.email },
      `User ${user.email} (ID: ${user.id}) has successfully logged in`
    );
    res.json({ user, accessToken, refreshToken });
  } catch (err: any) {
    logger.warn(
      { error: err, email: req.body.email },
      `Failed login attempt for ${req.body.email}`
    );
    res.status(401).json({ message: err.message });
  }
});

// Refresh endpoint (public)
router.post('/refresh', async (req: Request, res: Response) => {
  try {
    const tokens = await AuthService.refresh(req);
    res.json(tokens);
  } catch (err: any) {
    res.status(401).json({ message: err.message });
  }
});

router.post(
  '/logout',
  authMiddleware,
  async (req: Request, res: Response) => {
    try {
      await AuthService.logout(req);
      res.sendStatus(204);
    } catch (err: any) {
      res.status(400).json({ message: err.message });
    }
  }
);

export default router;
