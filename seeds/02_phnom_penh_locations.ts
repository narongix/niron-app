import { Knex } from 'knex';

export async function seed(knex: Knex): Promise<void> {
  // 1) clear existing data in the correct order
  await knex('communes').del();
  await knex('districts').del();
  await knex('city_provinces').del();
  await knex('countries').del();

  // 2) seed country
  const [country] = await knex< { id: number } >('countries')
    .insert({ name_en: 'Cambodia', name_kh: 'Cambodia', code: 'KH' })
    .returning('id');

  // 3) seed city/province
  const [cityProvince] = await knex<{ id: number }>('city_provinces')
    .insert({ name_en: 'Phnom Penh', name_kh: 'Phnom Penh', country_id: country })
    .returning('id');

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
    const [distId] = await knex<{ id: number }>('districts')
      .insert({
        name_en: district,
        name_kh: district,
        city_province_id: cityProvince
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
