import db from '../db';
import { User, CreateUserDTO, UpdateUserDTO, PublicUser } from '../user/user.model';

export class UserDAO {
    static table = 'users';
    static ROLES_TBL = 'roles';
    static USER_ROLES_TBL = 'user_roles';

    static async create(data: CreateUserDTO): Promise<User> {
        const dataObj = {
            email: data.email,
            phone_number: data.phone_number,
            password_hash: data.password_hash,
        }
        const [user] = await db<User>(this.table).insert(dataObj).returning('*');
        // insert addresses if provided
        if (data.addresses && data.addresses.length > 0) {
            const addressInserts = data.addresses.map(addr => ({
                street_details: addr.street_details,
                commune_id: addr.commune_id,
                user_id: user.id
            }));
            await db('addresses').insert(addressInserts);
        }
        return user;
    }
    static async findByEmail(email: string): Promise<User | null> {
        // 1) load the base user
        const [user] = await db<User>(this.table).where({ email });
        if (!user) return null;

        // 2) load their roles
        const roles = await this.loadRoles(user.id);

        return { ...user, roles };//
    }
    static async findById(id: number): Promise<User | null> {
        const [user] = await db<User>(this.table).where({ id });
        if (!user) return null;

        // 2) load their roles

        const roles = await this.loadRoles(user.id);

        return {
            ...user, roles
        }; // roles
    }

    // 1) Internal—fetches everything (e.g. for admin dashboards):
    static async getAllInternal(): Promise<User[]> {
        return db<User>(this.table).select('*');
    }

    // 2) Public—fetches only non-sensitive fields:
    static async getAllPublic(): Promise<PublicUser[]> {
        return db<PublicUser>(this.table)
            .select(
                'id',
                'email',
                'is_phone_verified',
                'is_verified',
                'verification_token',
                'created_at',
                'updated_at'
            );
    }

    //Set user role without deleting the existing roles

    // static loadRoles = async (userId: number): Promise<string[]> => {
    //     // 2) load their roles
    //     const roles: string[] = await db<string>(this.ROLES_TBL)
    //         .join(this.USER_ROLES_TBL, `${this.ROLES_TBL}.id`, `${this.USER_ROLES_TBL}.role_id`)
    //         .where(`${this.USER_ROLES_TBL}.user_id`, userId)
    //         .pluck(`${this.ROLES_TBL}.name`);
    //     return roles;
    // }


    static loadRoles = async (userId: number): Promise<{ role: string }[]> => {
        return await db<{ role: string }>(this.ROLES_TBL)
            .join(
                this.USER_ROLES_TBL,
                `${this.ROLES_TBL}.id`,
                `${this.USER_ROLES_TBL}.role_id`
            )
            .where(`${this.USER_ROLES_TBL}.user_id`, userId)
            .select(`${this.ROLES_TBL}.name as role`);
    }

    /**
 * Assign exactly this set of roles (by name) to the given user.
 * Old roles are removed, new ones inserted in one transaction.
 */
    static async setRoles(userId: number, roleNames: string[]): Promise<void> {
        console.log('setRoles DAO');
        // 1. fetch role IDs for the provided names
        const rows = await db(this.ROLES_TBL)
            .whereIn('name', roleNames)
            .select('id');
        const roleIds = rows.map(r => r.id);

        // 2. run in a transaction for atomicity
        await db.transaction(async trx => {
            // remove whatever roles the user had
            await trx(this.USER_ROLES_TBL)
                .where({ user_id: userId })
                .del();

            // insert only if there are roles to assign
            if (roleIds.length > 0) {
                const inserts = roleIds.map(roleId => ({
                    user_id: userId,
                    role_id: roleId
                }));
                await trx(this.USER_ROLES_TBL).insert(inserts);
            }
        });


    }


    static async findUserWithDetails(userId: number): Promise<User | null> {
        const row = await db('users')
            .select(
                'users.id',
                'users.email',
                'users.phone_number',
                'users.is_phone_verified',
                'users.is_verified',
                'users.verification_token',
                'users.created_at',
                'users.updated_at',
                // aggregate roles into a text[]:
                db.raw(`
        coalesce(
          array_agg(distinct roles.name) 
          filter (where roles.name is not null), 
          '{}'
        ) as roles
      `),
                // aggregate addresses into JSON objects
                db.raw(`
        coalesce(
          jsonb_agg(distinct to_jsonb(addresses.*)) 
          filter (where addresses.id is not null), 
          '[]'
        ) as addresses
      `)
            )
            .leftJoin('user_roles', 'users.id', 'user_roles.user_id')
            .leftJoin('roles', 'user_roles.role_id', 'roles.id')
            .leftJoin('addresses', 'users.id', 'addresses.user_id')
            .where('users.id', userId)
            .groupBy('users.id')
            .first();

        if (!row) return null;

        // TypeScript will see `row.roles` as string[] and `row.addresses` as any[].
        return {
            ...row,
            roles: row.roles,
            addresses: row.addresses
        };
    }


    static async deleteUser(userId: number): Promise<void> {

        return await db(this.table).where({ id: userId }).del();
    }

    static async updateUser(dto: UpdateUserDTO): Promise<User> {
        const dataObj = {
            email: dto.email,
            phone_number: dto.phone_number,
            is_phone_verified: dto.is_phone_verified,
            password_hash: dto.password_hash,
            is_verified: dto.is_verified,
            verification_token: dto.verification_token
        }
        const [user] = await db<User>(this.table).where({ id: dto.id }).update(dataObj).returning('*');
        return user;
    }

    // //retrieve user details by id
    // static async getUserById(id: number): Promise<User | null> {
    //     const [user] = await db<User>(this.table).where({ id });
    //     if (!user) return null;

    //     // 2) load their roles
    //     const roles = await this.loadRoles(user.id);

    //     return { ...user, roles };
    // }

}
