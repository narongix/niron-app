import { Router } from "express";
// import { UserController } from "../controllers/user.controller";
import userController from "../user.controller";
import { authMiddleware } from "../../authentication/auth.middleware";
import { authorizePolicy } from "../../authorization/CASL/authorizePolicy";
// import { validateBody } from '../middleware/validate';
// import { registerSchema } from '../schema/register.schema'

const router = Router();

//internal routes
router.get('/all', authMiddleware, userController.getAll.bind(userController)); //, authMiddleware

router.patch(
    '/:id/roles',
   
    authMiddleware,
    authorizePolicy('update', 'User'),
    userController.setRoles.bind(userController)); //, authMiddleware

router.get('/:id', authMiddleware, userController.getUserWithDetails.bind(userController)); //, authMiddleware

export default router;
