// create_nutrients.ts
import { Knex } from 'knex';
export async function up(knex: Knex): Promise<void> {
  await knex.schema.createTable('nutrients', (t) => {
    t.increments('id').primary();
    t.string('symbol', 12).notNullable().unique().comment('N, P2O5, K2O, CaO, MgO, S, Fe, Mn, Zn, Cu, B, Mo, SiO2, Na2O, Cl, Ni, Co, Se');
    t.string('name', 100).notNullable();
    t.string('kh_name', 100).notNullable();
    t.enu('category', ['macro','micro','non_essential_micro'], { useNative: true, enumName: 'nutrient_category' }).notNullable();
    t.string('unit_standard', 24).notNullable().defaultTo('kg/ha'); // default unit for requirements
    t.string('soil_test_unit', 24).nullable().defaultTo('mg/kg');   // typical soil-test unit
    t.timestamp('created_at').defaultTo(knex.fn.now()).notNullable();
    t.timestamp('updated_at').defaultTo(knex.fn.now()).notNullable();
  });
}
export async function down(knex: Knex): Promise<void> {
  await knex.schema.raw('DROP TYPE IF EXISTS nutrient_category CASCADE');
  await knex.schema.dropTableIfExists('nutrients');
}
