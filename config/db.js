const mysql = require("mysql2/promise");

const db = mysql.createPool({
    host: "localhost",
    user: "root",
    password: "root123",
    database: "freefire_enterprise",
    waitForConnections: true,
    connectionLimit: 10
});

module.exports = db;