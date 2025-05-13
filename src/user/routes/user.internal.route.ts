import { Router } from "express";
// import { UserController } from "../controllers/user.controller";
import userController from "../user.controller";


const router = Router();

//internal routes
router.get('/all', userController.getAll.bind(userController));
export default router;
