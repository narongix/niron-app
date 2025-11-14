// create_crop_nutrient_thresholds.ts
import { Knex } from 'knex';
export async function up(knex: Knex): Promise<void> {
  await knex.schema.createTable('crop_nutrient_thresholds', (t) => {
    t.increments('id').primary();
    t.integer('crop_id').unsigned().notNullable().references('id').inTable('crops').onDelete('CASCADE');
    t.integer('nutrient_id').unsigned().notNullable().references('id').inTable('nutrients').onDelete('CASCADE');
    t.decimal('min_level', 12, 4).nullable().comment('critical level in soil-test unit');
    t.decimal('toxicity_level', 12, 4).nullable().comment('toxicity threshold in soil-test unit');
    t.unique(['crop_id','nutrient_id'], 'uq_cnt_crop_nutrient');
  });
}
export async function down(knex: Knex): Promise<void> {
  await knex.schema.dropTableIfExists('crop_nutrient_thresholds');
}
