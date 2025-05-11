import { Knex } from 'knex';

export async function up(knex: Knex): Promise<void> {
    return knex.schema.createTable('users', table => {
        table.increments('id').primary();
        table.string('email', 255).notNullable().unique().comment('User email, used for login');
        table.string('password_hash', 255)
            .notNullable()
            .comment('Hashed & salted password');
        table.boolean('is_verified')
            .notNullable()
            .defaultTo(false)
            .comment('True once email has been verified');
        table.string('verification_token', 255)
            .nullable()
            .comment('One-time token for email verification/reset');
        table.string('phone_number', 20)
            .nullable()
            .unique()
            .comment('User phone number (e.g. +15558675309)');
        table.boolean('is_phone_verified')
            .notNullable()
            .defaultTo(false)
            .comment('True once phone number has been verified');
        table.timestamp('created_at')
            .notNullable()
            .defaultTo(knex.fn.now())
            .comment('When the user was created');
        table.timestamp('updated_at')
            .notNullable()
            .defaultTo(knex.fn.now())
            .comment('Last time user record was updated');
    });
}

export async function down(knex: Knex): Promise<void> {
    return knex.schema.dropTableIfExists('users');
}
