import { Knex } from 'knex';

export async function up(knex: Knex): Promise<void> {
    await knex.schema.createTable('crop_varieties', (table) => {
        table.increments('id').primary();

        table
            .integer('crop_id')
            .unsigned()
            .notNullable()
            .references('id')
            .inTable('crops')
            .onDelete('CASCADE')
            .comment('FK → crops.id (e.g., Rice)');

        table.string('name', 120).notNullable().comment('Variety name (EN) e.g., Srov Rumdoul');
        table.string('kh_name', 120).notNullable().comment('Variety name (Khmer)');

        table
            .integer('duration_days')
            .nullable()
            .comment('Typical cycle length for this variety (days)');

        table
            .string('type', 60)
            .nullable()
            .comment('e.g., Lowland, Upland, Aromatic, Short-duration, Early');

        table
            .decimal('yield_potential_t_ha', 5, 2)
            .nullable()
            .comment('Average potential yield (t/ha), e.g., 4.50');

        table.text('notes').nullable().comment('Resistance, adaptation, remarks');

        // Timestamps
        table.timestamp('created_at').notNullable().defaultTo(knex.fn.now());
        table.timestamp('updated_at').notNullable().defaultTo(knex.fn.now());

        // Constraints / indexes
        table.unique(['crop_id', 'name'], {
            indexName: 'uq_crop_varieties_crop_name',
        });
        table.index(['crop_id'], 'ix_crop_varieties_crop_id');


        // Optional sanity checks (Postgres-only)
        table.check('duration_days IS NULL OR duration_days > 0', [], 'chk_variety_duration_positive');
        table.check(
            'yield_potential_t_ha IS NULL OR yield_potential_t_ha >= 0',
            [],
            'chk_variety_yield_nonneg'
        );
    });
}

export async function down(knex: Knex): Promise<void> {
    await knex.schema.dropTableIfExists('crop_varieties');
}
