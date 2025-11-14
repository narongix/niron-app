// create_crop_nutrient_requirements.ts
import { Knex } from 'knex';
export async function up(knex: Knex): Promise<void> {
  await knex.schema.createTable('crop_nutrient_requirements', (t) => {
    t.increments('id').primary();
    t.integer('crop_id').unsigned().notNullable().references('id').inTable('crops').onDelete('CASCADE');
    t.integer('variety_id').unsigned().nullable().references('id').inTable('crop_varieties').onDelete('SET NULL');
    t.integer('nutrient_id').unsigned().notNullable().references('id').inTable('nutrients').onDelete('CASCADE');
    t.decimal('amount_per_unit_yield', 12, 4).notNullable().comment('e.g., kg nutrient per t yield');
    t.string('yield_unit', 24).notNullable().defaultTo('t/ha');
    t.jsonb('effect').notNullable().defaultTo(knex.raw(`'{}'::jsonb`)).comment('optional notes per nutrient (JSON)');
    t.unique(['crop_id','variety_id','nutrient_id'], 'uq_cnr_crop_var_nutrient');
  });
}
export async function down(knex: Knex): Promise<void> {
  await knex.schema.dropTableIfExists('crop_nutrient_requirements');
}
