import bcrypt from 'bcrypt';
import { UserDAO } from '../dao/user.dao'
import { User, CreateUserDTO,UpdateUserDTO } from '../models/user.model';
import jwt from 'jsonwebtoken';
const JWT_SECRET = process.env.JWT_SECRET;
//console.log the jwt secret to see if it is defined in color blue
// console.log('\x1b[34m%s\x1b[0m', `JWT_SECRET: ${JWT_SECRET}`);

export class UserService {
    static async register(dto: CreateUserDTO) {
        //add a console log to see if this function is hit in green color
        console.log('\x1b[32m%s\x1b[0m', 'Register function hit');
        const hash = await bcrypt.hash(dto.password, 12);
        return UserDAO.create({ ...dto, password_hash: hash });
    }
    static async login(dto: { email: string; password: string }) {
        console.log('\x1b[32m%s\x1b[0m', 'Login function hit');
        const user = await UserDAO.findByEmail(dto.email);
        if (!user) {
            throw new Error('User not found');
        }
        const isMatch = await bcrypt.compare(dto.password, user.password_hash);
        if (!isMatch) {
            throw new Error('Invalid credentials');
        }
        


        const token = jwt.sign({ userId: user.id }, JWT_SECRET!, {
            expiresIn: '1h'
        });
        return { user, token };
    }
    // …login, verifyEmail, etc…
}