// create_crop_cycles.ts
import { Knex } from 'knex';
export async function up(knex: Knex): Promise<void> {
  await knex.schema.createTable('crop_cycles', (t) => {
    t.increments('id').primary();
    t.integer('crop_id').unsigned().notNullable().references('id').inTable('crops').onDelete('CASCADE');
    t.integer('variety_id').unsigned().nullable().references('id').inTable('crop_varieties').onDelete('SET NULL');
    t.date('season_start_date').notNullable().comment('Day 0 for age-based schedules');
    t.jsonb('attributes').notNullable().defaultTo(knex.raw(`'{}'::jsonb`)); // field_id, area, notes, etc.
    t.timestamp('created_at').defaultTo(knex.fn.now()).notNullable();
    t.timestamp('updated_at').defaultTo(knex.fn.now()).notNullable();
  });
}
export async function down(knex: Knex): Promise<void> {
  await knex.schema.dropTableIfExists('crop_cycles');
}
