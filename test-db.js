const db = require("./config/db");

async function testConnection() {
    try {
        const [rows] = await db.query("SELECT DATABASE() AS database_name");

        console.log("Database Connected Successfully!");
        console.log(rows);

    } catch (error) {
        console.log("Database Connection Failed!");
        console.log(error.message);
    }
}

testConnection();