import { Knex } from 'knex';

export async function up(knex: Knex): Promise<void> {
  await knex.schema.createTable('crops', (table) => {
    table.increments('id').primary();
    table.string('name', 100).notNullable().comment('English common name');
    table.string('kh_name', 100).notNullable().comment('Khmer common name');
    table.string('scientific_name', 150).nullable().comment('Scientific name');
    table
      .integer('category_id')
      .unsigned()
      .notNullable()
      .references('id')
      .inTable('crop_categories')
      .onDelete('CASCADE');
    table.integer('growth_cycle_days').nullable().comment('Typical full cycle duration (days)');
    table.text('notes').nullable().comment('Management notes or remarks');
    table.timestamp('created_at').notNullable().defaultTo(knex.fn.now());
    table.timestamp('updated_at').notNullable().defaultTo(knex.fn.now());
  });
}

export async function down(knex: Knex): Promise<void> {
  await knex.schema.dropTableIfExists('crops');
}
