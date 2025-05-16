import { Knex } from 'knex';

export async function up(knex: Knex): Promise<void> {
  await knex.schema.createTable('addresses', table => {
    table.increments('id').primary();
    table.string('street_details', 500).notNullable().comment('Street, number, etc.');
    table
      .integer('commune_id')
      .notNullable()
      .references('id')
      .inTable('communes')
      .onDelete('CASCADE');
    table
      .integer('user_id')
      .notNullable()
      .references('id')
      .inTable('users')
      .onDelete('CASCADE');
    table.timestamp('created_at').notNullable().defaultTo(knex.fn.now());
  });
}

export async function down(knex: Knex): Promise<void> {
  await knex.schema.dropTableIfExists('addresses');
}
