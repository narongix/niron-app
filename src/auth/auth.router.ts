import { Router } from 'express';
import userController from '../controllers/user.controller';
import { AuthService } from './auth.service'

const router = Router();

// Public: anyone can register
router.post('/register', userController.register.bind(userController));

// Public login endpoint: uses composite middleware (LocalStrategy + token issue)
router.post('/login', AuthService.local, userController.login);

export default router;
