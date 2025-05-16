import { Knex } from 'knex';

export async function up(knex: Knex): Promise<void> {
  await knex.schema.createTable('countries', table => {
    table.increments('id').primary();
    table.string('name_en', 255).notNullable().unique().comment('Country name in English');
    table.string('name_kh', 255).notNullable().unique().comment('Country name in Khmer');
    table.string('code', 10).notNullable().unique().comment('ISO code');
    table.timestamp('created_at').notNullable().defaultTo(knex.fn.now());
  });
}

export async function down(knex: Knex): Promise<void> {
  await knex.schema.dropTableIfExists('countries');
}
