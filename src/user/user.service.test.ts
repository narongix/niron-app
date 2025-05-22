import bcrypt from 'bcrypt';
import { UserService } from './user.service';
import { UserDAO } from './user.dao';

jest.mock('bcrypt');
jest.mock('./user.dao');

describe('UserService.register', () => {
  it('should hash the password and call UserDAO.create with address data', async () => {
    (bcrypt.hash as jest.Mock).mockResolvedValue('hashed_pw');
    const dto = {
      email: 'jane@example.com',
      password: 'plaintext',
      addresses: [
        { street_details: '456 Elm St', commune_id: 2 }
      ],
      roles:[{role:'admin'}],
      is_phone_verified: false,
      is_verified: false
    };
    (UserDAO.create as jest.Mock).mockResolvedValue({
      id: 10,
      email: dto.email,
      phone_number: undefined,
      password_hash: 'hashed_pw',
      is_phone_verified: false,
      is_verified: false,
      verification_token: undefined,
      created_at: new Date(),
      updated_at: new Date(),
      roles: []
    });

    const result = await UserService.register(dto);

    expect(bcrypt.hash).toHaveBeenCalledWith(dto.password, 12);
    expect((UserDAO.create as jest.Mock)).toHaveBeenCalledWith({
      ...dto,
      password_hash: 'hashed_pw'
    });
    expect(result.email).toBe(dto.email);
  });
});
