
const db = require("../config/db");

// Get Activity Logs (Super Admin only)
exports.getLogs = async (req, res) => {
    try {
        const [logs] = await db.query(`
            SELECT
                activity_logs.log_id,
                activity_logs.action,
                activity_logs.description,
                activity_logs.ip_address,
                activity_logs.created_at,
                users.full_name,
                users.email,
                branches.branch_name
            FROM activity_logs
            LEFT JOIN users
                ON activity_logs.user_id = users.user_id
            LEFT JOIN branches
                ON activity_logs.branch_id = branches.branch_id
            ORDER BY activity_logs.log_id DESC
        `);

        res.json({
            success: true,
            logs
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            success: false,
            message: "Failed to load activity logs"
        });
    }
};
