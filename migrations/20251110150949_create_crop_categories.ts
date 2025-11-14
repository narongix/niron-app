import { Knex } from 'knex';

export async function up(knex: Knex): Promise<void> {
  await knex.schema.createTable('crop_categories', (table) => {
    table.increments('id').primary();
    table.string('name', 100).notNullable().comment('English name of the category');
    table.string('kh_name', 100).notNullable().comment('Khmer name of the category');
    table.text('description').nullable().comment('Description or examples');
    table.timestamp('created_at').notNullable().defaultTo(knex.fn.now());
    table.timestamp('updated_at').notNullable().defaultTo(knex.fn.now());
  });
}

export async function down(knex: Knex): Promise<void> {
  await knex.schema.dropTableIfExists('crop_categories');
}
