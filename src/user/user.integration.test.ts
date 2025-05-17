// import util from 'util';
// import { exec } from 'child_process';
// import db from '../db';
// import { UserService } from './user.service';
// import { UserDAO } from './user.dao';
// import { CreateUserDTO } from './user.model';

// const execAsync = util.promisify(exec);
// jest.setTimeout(30000);

// describe('User integration test', () => {
//   beforeAll(async () => {
//     // reset test database: rollback, migrate, seed
//     await execAsync('npm run db:test:reset');
//   }, 30000);

//   afterAll(async () => {
//     await db.destroy();
//   });

//   it('should create a user with an address and retrieve it from the database', async () => {
//     const dto: CreateUserDTO = {
//       email: 'integration@example.com',
//       password: 'secret123',
//       password_hash: '', // will be replaced by UserService
//       addresses: [
//         { street_details: '123 Integration St', commune_id: 1 }
//       ]
//     };

//     const created = await UserService.register(dto);

//     // verify user was created
//     const fetched = await UserDAO.findById(created.id);
//     expect(fetched).not.toBeNull();
//     if (!fetched) return;
//     expect(fetched.email).toBe(dto.email);

//     // verify address
//     const addresses = await db('addresses').where({ user_id: created.id });
//     expect(addresses).toHaveLength(1);
//     expect(addresses[0].street_details).toBe('123 Integration St');
//     expect(addresses[0].commune_id).toBe(1);
//   });
// });
