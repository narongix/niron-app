import { Knex } from 'knex';

export async function up(knex: Knex): Promise<void> {
  await knex.schema.createTable('city_provinces', table => {
    table.increments('id').primary();
    table.string('name', 255).notNullable().comment('City or province name');
    table
      .integer('country_id')
      .notNullable()
      .references('id')
      .inTable('countries')
      .onDelete('CASCADE');
    table.timestamp('created_at').notNullable().defaultTo(knex.fn.now());
  });
}

export async function down(knex: Knex): Promise<void> {
  await knex.schema.dropTableIfExists('city_provinces');
}
