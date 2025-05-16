import { Knex } from 'knex';

export async function up(knex: Knex): Promise<void> {
  await knex.schema.createTable('communes', table => {
    table.increments('id').primary();
    table.string('name', 255).notNullable().comment('Commune name');
    table
      .integer('district_id')
      .notNullable()
      .references('id')
      .inTable('districts')
      .onDelete('CASCADE');
    table.timestamp('created_at').notNullable().defaultTo(knex.fn.now());
  });
}

export async function down(knex: Knex): Promise<void> {
  await knex.schema.dropTableIfExists('communes');
}
