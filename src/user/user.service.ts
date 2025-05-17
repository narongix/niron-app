import bcrypt from 'bcrypt';
import { UserDAO } from './user.dao'
import { User, CreateUserDTO, UpdateUserDTO, PublicUser } from './user.model';
import jwt from 'jsonwebtoken';
import logger from '../config/pino';


//console.log the jwt secret to see if it is defined in color blue
// console.log('\x1b[34m%s\x1b[0m', `JWT_SECRET: ${JWT_SECRET}`);

export class UserService {
    static async register(dto: CreateUserDTO) {
        const hash = await bcrypt.hash(dto.password, 12);
        return UserDAO.create({ ...dto, password_hash: hash });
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


}