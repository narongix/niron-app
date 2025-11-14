// alter_crops_add_subcategory_and_attributes.ts
import { Knex } from 'knex';
export async function up(knex: Knex): Promise<void> {
  await knex.schema.alterTable('crops', (t) => {
    t.string('sub_category', 100).nullable().comment('e.g., Oil-bearing, Tuber, Palm, etc.');
    t.jsonb('attributes').notNullable().defaultTo(knex.raw(`'{}'::jsonb`));
  });
  await knex.raw(`
    CREATE INDEX IF NOT EXISTS ix_crops_attributes_gin
    ON crops USING GIN (attributes jsonb_path_ops);
  `);
}
export async function down(knex: Knex): Promise<void> {
  await knex.raw(`DROP INDEX IF EXISTS ix_crops_attributes_gin;`);
  await knex.schema.alterTable('crops', (t) => {
    t.dropColumn('attributes');
    t.dropColumn('sub_category');
  });
}
