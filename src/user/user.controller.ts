import { Request, Response } from 'express';
import { UserService } from './user.service';
import logger from '../config/pino';



class UserController {

    async register(req: Request, res: Response) {

        try {
            logger.info(req.body);
            const user = await UserService.register(req.body);
            res.status(201).json({
                success: true,
                user
            });

        } catch (e: any) {
            // Log the error with a custom message
            logger.error(e);

            res.status(400).json({
                success: false,
                error: {
                    message: 'User registration failed',
                    code: 'USER_REGISTRATION_FAILED',
                    details: e.detail || e.constrant
                }
            })
        };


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

        await UserService.setRoles(id, roles);
        //   res.sendStatus(204);
        res.status(204).json({ message: 'Roles updated successfully' });
    }
    async getUserWithDetails(req: Request, res: Response): Promise<void> {
        const user = await UserService.getUserWithDetails(+req.params.id);
        // console.log({ user })
        if (!user) {
            res.sendStatus(404);
            return;
        }
        res.json(user);      // send it, but don’t “return user”
    }

    async deleteUser(req: Request, res: Response): Promise<void> {

        try {
            const id = Number(req.params.id);
            const user = await UserService.deleteUser(id);
            res.status(204).json({ message: 'User deleted successfully' });
        } catch (e: any) {
            res.status(400).json({
                success: false,
                error: {
                    message: e.message,
                    code: 'USER_DELETION_FAILED',
                    details: e.detail || e.constrant
                }
            })
        }

    }


    async updateUser(req: Request, res: Response): Promise<void> {
        try {
            const id = +req.params.id;
           console.log(req.body)
            req.body.id = id;
            const user = await UserService.updateUser(req.body);
            res.status(200).json(user);
        }
        catch (e: any) {
            res.status(400).json({
                success: false,
                error: {
                    message: e.message,
                    code: 'USER_UPDATE_FAILED',
                    details: e.detail || e.constrant
                }
            })
        }



    }

}
export default new UserController;
