
import knex from 'knex';

import 'dotenv-flow/config';
// import path from 'path';

const {
  DB_HOST,
  DB_PORT,
  DB_USER,
  DB_PASSWORD,
  DB_NAME,
} = process.env;

// if your password or user contains special characters, it's safer to use the object form below
const connection:object = {
  host:     DB_HOST,
  port:     DB_PORT,
  user:     DB_USER,
  password: DB_PASSWORD,
  database: DB_NAME,
};

// --- initialize knex ---
const db = knex({
    client: 'pg',
    connection: connection,
    pool: { min: 2, max: 10 },
  });
  
  export default  db;