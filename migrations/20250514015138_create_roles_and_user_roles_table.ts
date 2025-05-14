import { Knex } from 'knex';

export async function up(knex: Knex): Promise<void> {
    // 1) roles table
    await knex.schema.createTable('roles', table => {
        table.increments('id').primary();
        table.string('name', 50).notNullable().unique().comment('e.g. admin, moderator, user');
        table.timestamp('created_at').notNullable().defaultTo(knex.fn.now());
    });

    // 2) join table for many-to-many users ↔ roles
    await knex.schema.createTable('user_roles', table => {
        table.increments('id').primary();
        table
            .integer('user_id')
            .notNullable()
            .references('id')
            .inTable('users')
            .onDelete('CASCADE');
        table
            .integer('role_id')
            .notNullable()
            .references('id')
            .inTable('roles')
            .onDelete('CASCADE');
        table.unique(['user_id', 'role_id']);
    });
}

export async function down(knex: Knex): Promise<void> {
    await knex.schema.dropTableIfExists('user_roles');
    await knex.schema.dropTableIfExists('roles');
}
