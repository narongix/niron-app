import { Knex } from 'knex';

export async function seed(knex: Knex): Promise<void> {
  // Deletes ALL existing entries
  await knex('crop_categories').del();

  // Inserts seed entries
  await knex('crop_categories').insert([
    { id: 1, name: 'Cereal', kh_name: 'ធញ្ញជាតិ', description: 'Rice, maize, wheat, etc.' },
    { id: 2, name: 'Fruit Tree', kh_name: 'ដើមផ្លែឈើ', description: 'Durian, mango, banana, etc.' },
    { id: 3, name: 'Leafy Vegetable', kh_name: 'បន្លែស្លឹក', description: 'Lettuce, spinach, kale, etc.' },
    { id: 4, name: 'Fruiting Vegetable', kh_name: 'បន្លែផ្លែ', description: 'Tomato, cucumber, chili, etc.' },
    { id: 5, name: 'Root Crop', kh_name: 'ដំណាំ​ឫស', description: 'Cassava, carrot, potato, etc.' },
    { id: 6, name: 'Industrial Crop', kh_name: 'ដំណាំឧស្សាហកម្ម', description: 'Sugarcane, rubber, oil palm, etc.' },
    { id: 7, name: 'Legume', kh_name: 'ដំណាំសណ្ដែក', description: 'Soybean, mung bean, peanut, etc.' },
  ]);
}
