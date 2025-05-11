const db = require('../db');

class mainDAO {
    async  insertConfig(value, key) {
        try {
          // for PostgreSQL, .returning('id') gives you the inserted row’s ID
          const [insertedId] = await db('configuration')
            .insert({ key, value })
            .returning('id');
      
          return insertedId;
        } catch (err) {
          console.error('Failed to insert config:', err);
          throw err;
        }
      }

}
module.exports = new mainDAO();