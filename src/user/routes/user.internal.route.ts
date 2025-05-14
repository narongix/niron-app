import { Router } from "express";
// import { UserController } from "../controllers/user.controller";
import userController from "../user.controller";

import passport from "../../config/passport";
import { authMiddleware }  from "../../auth/auth.middleware";


const router = Router();

//internal routes
router.get('/all',authMiddleware, userController.getAll.bind(userController)); //, authMiddleware
router.patch('/:id/roles', authMiddleware, userController.setRoles.bind(userController)); //, authMiddleware
export default router;
