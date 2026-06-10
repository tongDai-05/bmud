const mysql = require("mysql2");

const db = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME
});

db.promise()
  .query("SELECT 1")
  .then(() => console.log("MySQL Connected"))
  .catch(err => console.log("DB Error:", err.message));

module.exports = db.promise();