require('dotenv').config();
const express = require('express');
const db = require('./db'); // ดึงการเชื่อมต่อจากไฟล์ db.js มาใช้

const app = express();
app.use(express.json());

app.get('/', (req, res) => {
  res.send('Server กำลังทำงาน!');
});

// ดึง PORT จาก .env (ซึ่งต้องได้เลข 3000)
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server รันอยู่ที่ port ${PORT}`);
});