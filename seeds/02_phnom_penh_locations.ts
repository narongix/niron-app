import { Knex } from 'knex';

export async function seed(knex: Knex): Promise<void> {
  // 1) clear existing data in the correct order
  await knex('communes').del();
  await knex('districts').del();
  await knex('city_provinces').del();
  await knex('countries').del();

  // 2) seed country
  const [{ id: countryId }] = await knex('countries')
    .insert({ name_en: 'Cambodia', name_kh: 'Cambodia', code: 'KH' })
    .returning('id');

  const phnomPenhCityId = 15;

  const city_provinces = [
    { id: 1, name_en: 'Banteay Meanchey', name_kh: 'បន្ទាយមានជ័យ', country_id: countryId },
    { id: 2, name_en: 'Battambang', name_kh: 'បាត់ដំបង', country_id: countryId },
    { id: 3, name_en: 'Kampong Cham', name_kh: 'កំពង់ចាម', country_id: countryId },
    { id: 4, name_en: 'Kampong Chhnang', name_kh: 'កំពង់ឆ្នាំង', country_id: countryId },
    { id: 5, name_en: 'Kampong Speu', name_kh: 'កំពង់ស្ពឺ', country_id: countryId },
    { id: 6, name_en: 'Kampong Thom', name_kh: 'កំពង់ធំ', country_id: countryId },
    { id: 7, name_en: 'Kampot', name_kh: 'កំពត', country_id: countryId },
    { id: 8, name_en: 'Kandal', name_kh: 'កណ្ដាល', country_id: countryId },
    { id: 9, name_en: 'Kep', name_kh: 'កែប', country_id: countryId },
    { id: 10, name_en: 'Koh Kong', name_kh: 'កោះកុង', country_id: countryId },
    { id: 11, name_en: 'Kratie', name_kh: 'ក្រចេះ', country_id: countryId },
    { id: 12, name_en: 'Mondulkiri', name_kh: 'មណ្ឌលគិរី', country_id: countryId },
    { id: 13, name_en: 'Oddar Meanchey', name_kh: 'ឧត្តរមានជ័យ', country_id: countryId },
    { id: 14, name_en: 'Pailin', name_kh: 'ពៃលិន', country_id: countryId },
    { id: 15, name_en: 'Phnom Penh', name_kh: 'ភ្នំពេញ', country_id: countryId },  // municipality
    { id: 16, name_en: 'Preah Vihear', name_kh: 'ព្រះវិហារ', country_id: countryId },
    { id: 17, name_en: 'Preah Sihanouk', name_kh: 'ព្រះសីហនុ', country_id: countryId },
    { id: 18, name_en: 'Prey Veng', name_kh: 'ព្រៃវែង', country_id: countryId },
    { id: 19, name_en: 'Pursat', name_kh: 'ពោធិ៍សាត់', country_id: countryId },
    { id: 20, name_en: 'Ratanakiri', name_kh: 'រតនគិរី', country_id: countryId },
    { id: 21, name_en: 'Siem Reap', name_kh: 'សៀមរាប', country_id: countryId },
    { id: 22, name_en: 'Stung Treng', name_kh: 'ស្ទឹងត្រែង', country_id: countryId },
    { id: 23, name_en: 'Svay Rieng', name_kh: 'ស្វាយរៀង', country_id: countryId },
    { id: 24, name_en: 'Takeo', name_kh: 'តាកែវ', country_id: countryId },
    { id: 25, name_en: 'Tbong Khmum', name_kh: 'ត្បូងឃ្មុំ', country_id: countryId }
  ];

  await knex('city_provinces').insert(city_provinces);

  // // 3) seed city/province
  // const [{ id: cityProvinceId }] = await knex('city_provinces')
  //   .insert({ name_en: 'Phnom Penh', name_kh: 'Phnom Penh', country_id: countryId })
  //   .returning('id');

  // 4) districts & their communes
  const data = [
    {
      district: 'Boeng Keng Kang',
      communes: [
        'Boeng Keng Kang Ti Bei',
        'Boeng Keng Kang Ti Muoy',
        'Boeng Keng Kang Ti Pir',
        'Oulampik',
        'Tumnob Tuek',
        'Tuol Svay Prey Ti Muoy',
        'Tuol Svay Prey Ti Pir'
      ]
    },
    {
      district: 'Chamkar Mon',
      communes: [
        'Boeng Trabaek',
        'Phsar Daeum Thkov',
        'Tonle Basak',
        'Tuol Tumpung Ti Muoy',
        'Tuol Tumpung Ti Pir'
      ]
    },
    {
      district: 'Chbar Ampov',
      communes: [
        'Chbar Ampov Ti Muoy',
        'Chbar Ampov Ti Pir',
        'Kbal Kaoh',
        'Nirouth',
        'Preaek Aeng',
        'Preaek Pra',
        'Preaek Thmei',
        'Veal Sbov'
      ]
    },
    {
      district: 'Chroy Changvar',
      communes: [
        'Bak Kaeng',
        'Chrouy Changvar',
        'Kaoh Dach',
        'Preaek Lieb',
        'Preaek Ta Sek'
      ]
    },
    {
      district: 'Dangkao',
      communes: [
        'Cheung Aek',
        'Dangkao',
        'Kong Noy',
        'Krang Pongro',
        'Pong Tuek',
        'Preaek Kampues',
        'Prey Sa',
        'Prey Veaeng',
        'Roluos',
        'Sak Sampov',
        'Spean Thma',
        'Tien'
      ]
    },
    {
      district: 'Doun Penh',
      communes: [
        'Boeng Reang',
        'Chakto Mukh',
        'Chey Chummeah',
        'Phsar Chas',
        'Phsar Kandal Ti Muoy',
        'Phsar Kandal Ti Pir',
        'Phsar Thmei Ti Bei',
        'Phsar Thmei Ti Muoy',
        'Phsar Thmei Ti Pir',
        'Srah Chak',
        'Voat Phnum'
      ]
    },
    {
      district: 'Kamboul',
      communes: [
        'Boeng Thum',
        'Kamboul',
        'Kantaok',
        'Ovlaok',
        'Phleung Chheh Roteh',
        'Prateah Lang',
        'Snaor'
      ]
    },
    {
      district: 'Mean Chey',
      communes: [
        'Chak Angrae Leu',
        'Chak Angrae Kraom',
        'Stueng Mean Chey 1',
        'Stueng Mean Chey 2',
        'Stueng Mean Chey 3',
        'Boeng Tumpun 1',
        'Boeng Tumpun 2'
      ]
    },
    {
      district: 'Prek Pnov',
      communes: [
        'Kouk Roka',
        'Ponhea Pon',
        'Ponsang',
        'Preaek Phnov',
        'Samraong'
      ]
    },
    {
      district: 'Prampir Makara',
      communes: [
        'Boeng Proluet',
        'Mittapheap',
        'Monourom',
        'Ou Ruessei Ti Bei',
        'Ou Ruessei Ti Buon',
        'Ou Ruessei Ti Muoy',
        'Ou Ruessei Ti Pir',
        'Veal Vong'
      ]
    },
    {
      district: 'Pou Senchey',
      communes: [
        'Chaom Chau Ti Muoy',
        'Chaom Chau Ti Pir',
        'Chaom Chau Ti Bei',
        'Kakab Ti Muoy',
        'Kakab Ti Pir',
        'Samraong Kraom',
        'Trapeang Krasang'
      ]
    },
    {
      district: 'Russey Keo',
      communes: [
        'Chrang Chamreh Ti Muoy',
        'Chrang Chamreh Ti Pir',
        'Kilomaetr Lekh Prammuoy',
        'Ruessei Kaev',
        'Svay Pak',
        'Tuol Sangkae Ti Muoy',
        'Tuol Sangkae Ti Pir'
      ]
    },
    {
      district: 'Sen Sok',
      communes: [
        'Khmuonh',
        'Kouk Khleang',
        'Krang Thnong',
        "Ou Baek K'am",
        'Phnum Penh Thmei',
        'Tuek Thla'
      ]
    },
    {
      district: 'Tuol Kouk',
      communes: [
        'Boeng Kak Ti Muoy',
        'Boeng Kak Ti Pir',
        'Boeng Salang',
        'Phsar Daeum Kor',
        'Phsar Depou Ti Bei',
        'Phsar Depou Ti Muoy',
        'Phsar Depou Ti Pir',
        "Tuek L'ak Ti Bei",
        "Tuek L'ak Ti Muoy",
        "Tuek L'ak Ti Pir"
      ]
    }
  ];

  for (const { district, communes } of data) {
    const [{ id: distId }] = await knex('districts')
      .insert({
        name_en: district,
        name_kh: district,
        city_province_id: phnomPenhCityId
      })
      .returning('id');

    for (const com of communes) {
      await knex('communes').insert({
        name_en: com,
        name_kh: com,
        district_id: distId
      });
    }
  }



}
