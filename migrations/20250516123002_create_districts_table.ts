import { Knex } from 'knex';

export async function up(knex: Knex): Promise<void> {
  await knex.schema.createTable('districts', table => {
    table.increments('id').primary();
    table.string('name', 255).notNullable().comment('District name');
    table
      .integer('city_province_id')
      .notNullable()
      .references('id')
      .inTable('city_provinces')
      .onDelete('CASCADE');
    table.timestamp('created_at').notNullable().defaultTo(knex.fn.now());
  });
}

export async function down(knex: Knex): Promise<void> {
  await knex.schema.dropTableIfExists('districts');
}
