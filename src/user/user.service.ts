import bcrypt from 'bcrypt';
import { UserDAO } from './user.dao'
import { User, CreateUserDTO, UpdateUserDTO, PublicUser, RegisterUserDTO } from './user.model';
import jwt from 'jsonwebtoken';
import logger from '../config/pino';


//console.log the jwt secret to see if it is defined in color blue
// console.log('\x1b[34m%s\x1b[0m', `JWT_SECRET: ${JWT_SECRET}`);

export class UserService {
    static async register(dto: RegisterUserDTO) {
        const hash = await bcrypt.hash(dto.password, 12);
        //get the user id and update the user roles
        const user = await UserDAO.create({ ...dto, password_hash: hash });
        //map object of user to an array of user roles
        const rolesArray = dto.roles.map(role => role.role);
        console.log({ "userId": user.id, userRole: rolesArray });
        await UserDAO.setRoles(user.id, rolesArray);
        user.roles = dto.roles;
        return user;

    }

    static async getAll() {
        // 1) Log at INFO level to indicate the operation has started
        logger.info({ module: 'UserService', action: 'getAllUsers' }, 'Fetching all users');

        // 2) Perform the DB call
        const users: PublicUser[] = await UserDAO.getAllPublic();

        // 3) Log at DEBUG (more verbose) with metadata
        logger.debug(
            { module: 'UserService', action: 'getAllUsers', count: users.length },
            'Fetched users'
        );
        //remove fields from user object
        return users;
    }

    static async getAllPublic() {
        // 1) Log at INFO level to indicate the operation has started   
        logger.info({ module: 'UserService', action: 'getAllPublicUsers' }, 'Fetching all public users');
        // 2) Perform the DB call
        const users: PublicUser[] = await UserDAO.getAllPublic();
        // 3) Log at DEBUG (more verbose) with metadata
        logger.debug(
            { module: 'UserService', action: 'getAllPublicUsers', count: users.length },
            'Fetched public users'
        );
        //remove fields from user object
        return users;
    }

    static async setRoles(userId: number, roleNames: string[]) {
        // 1) Log at INFO level to indicate the operation has started
        logger.info({ module: 'UserService', action: 'setRoles' }, 'Setting roles for user');

        // 2) Perform the DB call
        await UserDAO.setRoles(userId, roleNames);

        // 3) Log at DEBUG (more verbose) with metadata
        logger.debug(
            { module: 'UserService', action: 'setRoles', userId, roles: roleNames },
            'Set roles for user'
        );
    }

    static async getUserWithDetails(userId: number): Promise<User | null> {
        const user = await UserDAO.findUserWithDetails(userId);
        return user;
    }

    static async deleteUser(userId: number): Promise<void> {
        const user = await UserDAO.findById(userId);
        console.log({ user });
        if (user) {
            if (user.roles.some(role => role.role === 'admin')) {
                throw new Error('Cannot delete admin user');
            }
            await UserDAO.deleteUser(userId);
            logger.info({ module: 'UserService', action: 'delete user', userId });
        } else {

            throw new Error('User not found');
        }
    }

    static async updateUser(dto: UpdateUserDTO): Promise<User> {

        const user = await UserDAO.findById(dto.id);
        if (!user) {
            throw new Error('User not found');
        }
        if (dto.password) {
            dto.password_hash = await bcrypt.hash(dto.password, 12);
        }
        const updatedUser = await UserDAO.updateUser(dto);
        return updatedUser;
    }


}


