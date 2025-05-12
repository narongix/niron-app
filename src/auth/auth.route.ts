import { Router } from 'express';
import userController from '../controllers/user.controller';

// AuthRouter handles registration and login (public endpoints)
const authRouter = Router();

// Anyone can register (admin-created or self-signup)
authRouter.post('/register', userController.register.bind(userController));

// Public login endpoint returns a JWT token after validating credentials
authRouter.post('/login', userController.login.bind(userController));

export default authRouter;
