import { Router } from "express";
// import { UserController } from "../controllers/user.controller";
import userController from "../controllers/user.controller";


const router = Router();
// router.post('/register', userController.register);
// router.post('/register', () =>{
//     console.log('Register endpoint hit');
// });
router.get('/all', userController.getAll.bind(userController));

export default router;
