// knexfile.js
import 'dotenv-flow/config';
// require('dotenv-flow/config');
// require('dotenv-flow').config({ debug: true });
import path from 'path';
// const path = require('path');



console.log('cwd:', process.cwd());
console.log('NODE_ENV:', process.env.NODE_ENV);
console.log('raw .env:', {
  DB_HOST:  process.env.DB_HOST,
  DB_PORT:  process.env.DB_PORT,
  DB_NAME:  process.env.DB_NAME,
});

const {
  DB_HOST,
  DB_PORT,
  DB_USER,
  DB_PASSWORD,
  DB_NAME,
} = process.env;

// if your password or user contains special characters, it's safer to use the object form below
const connection = {
  host:     DB_HOST,
  port:     DB_PORT,
  user:     DB_USER,
  password: DB_PASSWORD,
  database: DB_NAME,
};

// console.log({connection});

module.exports = {
  development: {
    client:  'pg',
    // either:
    // connection: `postgres://${DB_USER}:${DB_PASSWORD}@${DB_HOST}:${DB_PORT}/${DB_NAME}`,
    connection,
    migrations: {
      directory: path.join(__dirname, 'migrations'),
    },
    seeds: {
      directory: path.join(__dirname, 'seeds'),
    },
  },

  // add a `test` block if you plan to run migrations in CI or in Jest
  test: {
    client:     'pg',
    connection:  { ...connection, database: `${DB_NAME}` }, //process.env.TEST_DATABASE_URL ||
    migrations: { directory: path.join(__dirname, 'migrations') },
    seeds:      { directory: path.join(__dirname, 'seeds') },
  },

  // and you can add `production` too
  production: {
    client:     'pg',
    connection: process.env.DATABASE_URL,  // e.g. on Heroku
    migrations: { directory: path.join(__dirname, 'migrations') },
    seeds:      { directory: path.join(__dirname, 'seeds') },
  },
};
