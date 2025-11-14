import { Knex } from 'knex';

export async function up(knex: Knex): Promise<void> {
  // Enable pgcrypto/jsonb ops if needed (usually not necessary)
  await knex.schema.alterTable('crop_varieties', (table) => {
    table.jsonb('attributes').notNullable().defaultTo(knex.raw(`'{}'::jsonb`))
      .comment('Free-form attributes, e.g. {"drought_tolerance":"high","grain_length_mm":6.8}');
  });

  // GIN index for fast JSONB key/value queries
  await knex.raw(`
    CREATE INDEX IF NOT EXISTS ix_crop_varieties_attributes_gin
    ON crop_varieties
    USING GIN (attributes jsonb_path_ops);
  `);

  // (Optional) do the same for crops if you want crop-level attributes too
  // await knex.schema.alterTable('crops', (table) => {
  //   table.jsonb('attributes').notNullable().defaultTo(knex.raw(`'{}'::jsonb`))
  //     .comment('Crop-level attributes');
  // });
  // await knex.raw(`
  //   CREATE INDEX IF NOT EXISTS ix_crops_attributes_gin
  //   ON crops
  //   USING GIN (attributes jsonb_path_ops);
  // `);
}

export async function down(knex: Knex): Promise<void> {
  await knex.raw(`DROP INDEX IF EXISTS ix_crop_varieties_attributes_gin;`);
  await knex.schema.alterTable('crop_varieties', (table) => {
    table.dropColumn('attributes');
  });

  // await knex.raw(`DROP INDEX IF EXISTS ix_crops_attributes_gin;`);
  // await knex.schema.alterTable('crops', (table) => {
  //   table.dropColumn('attributes');
  // });
}
