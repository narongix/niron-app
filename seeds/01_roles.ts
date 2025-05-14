import { Knex } from 'knex';

export async function seed(knex: Knex): Promise<void> {
  // 1) clean out existing entries
  await knex('user_roles').del();
  await knex('roles').del();

  // 2) insert base roles
  await knex('roles').insert([
    { name: 'admin'     },
    { name: 'moderator' },
    { name: 'user'      },
  ]);
}
