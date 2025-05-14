import { Request, Response } from 'express';
import { UserService } from './user.service';



class UserController {

    async register(req: Request, res: Response) {
        // console.log('Controller');
        const user = await UserService.register(req.body);
        res.status(201).json(user);
    }

    async getAll(req: Request, res: Response) {
        // console.log('Controller');
        const users = await UserService.getAll();
        res.status(200).json(users);
    }
    async getAllPublic(req: Request, res: Response) {
        // console.log('Controller');
        const users = await UserService.getAllPublic();
        res.status(200).json(users);
    }
    async setRoles(req: Request, res: Response) {
        // console.log('Controller');
        const id = Number(req.params.id);
        const roles = req.body.roles as string[];
        console.log('Roles:', roles);
        console.log('ID:', id);
        await UserService.setRoles(id, roles);
        //   res.sendStatus(204);
        res.status(204).json({ message: 'Roles updated successfully' });
    }

}
export default new UserController;
