const mysql = require('mysql2');

const pool = mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: 'mdsm2201017m', // your MySQL password
  database: 'testdb'
});

module.exports = pool.promise();
