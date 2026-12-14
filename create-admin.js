
const bcrypt = require("bcryptjs");
const db = require("./config/db");

async function createAdmin() {
    try {
        const password = "Admin@12345";
        const hashedPassword = await bcrypt.hash(password, 10);

        await db.query(
            `INSERT INTO users
            (branch_id, full_name, email, password_hash, role)
            VALUES (?, ?, ?, ?, ?)`,
            [
                null,
                "Super Admin",
                "admin@freefire.com",
                hashedPassword,
                "super_admin"
            ]
        );

        console.log("Super Admin Created Successfully!");
    } catch (error) {
        console.log("Error:", error.message);
    } finally {
        await db.end();
    }
}

createAdmin();
