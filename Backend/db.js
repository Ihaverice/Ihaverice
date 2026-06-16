require('dotenv').config();
const mysql = require('mysql2');

const db = mysql.createConnection({
  host: process.env.DB_HOST,
  port: process.env.DB_PORT || 3306,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
});

db.connect((err) => {
  if (err) {
    console.error('เชื่อมต่อ DB ไม่ได้:', err.message);
    return;
  }
  console.log('เชื่อมต่อ DB สำเร็จ!');
});

module.exports = db;