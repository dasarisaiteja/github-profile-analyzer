const mysql = require("mysql2");

const connection = mysql.createConnection({
  socketPath: "/tmp/mysql.sock",
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME
});

connection.connect((err) => {
  if (err) {
    console.error("Database connection failed:");
    console.error(err);
  } else {
    console.log("MySQL Connected");
  }
});

module.exports = connection;