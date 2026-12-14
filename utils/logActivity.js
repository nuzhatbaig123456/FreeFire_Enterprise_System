
const db = require("../config/db");

async function logActivity(req, action, description, branchId = null) {
    try {
        const user = req.session?.user;

        await db.query(
            `INSERT INTO activity_logs
            (user_id, branch_id, action, description, ip_address)
            VALUES (?, ?, ?, ?, ?)`,
            [
                user?.user_id || null,
                branchId || user?.branch_id || null,
                action,
                description,
                req.ip || null
            ]
        );

    } catch (error) {
        console.error("Activity Log Error:", error.message);
    }
}

module.exports = logActivity;
