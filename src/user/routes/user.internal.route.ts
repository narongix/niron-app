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
// set roles
router.patch(
    '/:id/roles',

    authMiddleware,
    // authorizePolicy('update', 'User'),
    userController.setRoles.bind(userController)); //, authMiddleware
//get user by id
router.get('/:id', authMiddleware, userController.getUserWithDetails.bind(userController)); //, authMiddleware
router.delete('/:id',
    authMiddleware,
    authorizePolicy('delete', 'User'),
    userController.deleteUser.bind(userController));

//update user
router.patch('/:id',
    authMiddleware,
    authorizePolicy('update', 'User'),
    userController.updateUser.bind(userController)
);
//

export default router;
