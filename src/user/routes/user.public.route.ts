import { Router } from "express";
// import { UserController } from "../controllers/user.controller";
import userController from "../user.controller";


const router = Router();
router.get('/users/all', userController.getAllPublic.bind(userController));
export default router;
