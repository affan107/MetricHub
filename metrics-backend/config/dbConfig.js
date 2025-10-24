const sqlite3 = require('sqlite3').verbose();
const path = require('path');

// Adjust the path to the database file in the 'models' folder
const dbPath = path.join(__dirname, '..', 'models', 'credentials.db');

let db = new sqlite3.Database('credentials.db', (err) => {
  if (err) {
    console.error('Error connecting to database:', err.message);
  } else {
    console.log('Connected to the credentials database');
  }
});

module.exports = db;
