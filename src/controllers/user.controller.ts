import { Request, Response } from 'express';
import { UserService } from '../services/user.service';



class UserController {

    async register(req: Request, res: Response) {
        // console.log('Controller');
        const user = await UserService.register(req.body);
        res.status(201).json(user);
    }
    async login(req: Request, res: Response) {
        // console.log('Controller');
        const user = await UserService.login(req.body);
        res.status(200).json(user);
    }

}
export default new UserController;
