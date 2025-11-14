// create_growth_phase_groups_and_stages.ts
import { Knex } from 'knex';
export async function up(knex: Knex): Promise<void> {
  await knex.schema.createTable('growth_phase_groups', (t) => {
    t.increments('id').primary();
    t.integer('crop_id').unsigned().notNullable().references('id').inTable('crops').onDelete('CASCADE');
    t.string('name', 120).notNullable().comment('e.g., Default Rice Phases');
    t.jsonb('meta').notNullable().defaultTo(knex.raw(`'{}'::jsonb`));
    t.unique(['crop_id','name'], 'uq_gpg_crop_name');
  });

  await knex.schema.createTable('growth_stages', (t) => {
    t.increments('id').primary();
    t.integer('group_id').unsigned().notNullable().references('id').inTable('growth_phase_groups').onDelete('CASCADE');
    t.string('name', 120).notNullable();            // e.g., Establishment, Tillering, PI, Flowering, Grain Fill, Maturity
    t.integer('day_start').notNullable();           // offset from season start
    t.integer('day_end').notNullable();
    t.integer('sort_order').notNullable().defaultTo(0);
    t.text('notes').nullable();
    t.unique(['group_id','name'], 'uq_gs_group_name');
    t.index(['group_id','sort_order'], 'ix_gs_group_sort');
  });
}
export async function down(knex: Knex): Promise<void> {
  await knex.schema.dropTableIfExists('growth_stages');
  await knex.schema.dropTableIfExists('growth_phase_groups');
}
