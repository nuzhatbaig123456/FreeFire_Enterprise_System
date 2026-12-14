
const db = require("../config/db");
const { createBackup, restoreBackup } = require("../utils/backupService");
const logActivity = require("../utils/logActivity");

exports.getBackups = async (req, res) => {
    try {
        const [backups] = await db.query(`
            SELECT backups.*, users.full_name
            FROM backups
            LEFT JOIN users ON backups.created_by = users.user_id
            ORDER BY backups.backup_id DESC
        `);

        res.json({ success: true, backups });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            success: false,
            message: "Failed to load backups"
        });
    }
};

exports.createManualBackup = async (req, res) => {
    try {
        const filename = await createBackup(
            "manual",
            req.session.user.user_id
        );

        await logActivity(
            req,
            "BACKUP_CREATED",
            `Manual backup created: ${filename}`
        );

        res.json({
            success: true,
            message: "Backup created successfully",
            filename
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            success: false,
            message: "Backup creation failed"
        });
    }
};

exports.restoreSelectedBackup = async (req, res) => {
    try {
        const { backup_id } = req.body;

        if (!backup_id) {
            return res.status(400).json({
                success: false,
                message: "Backup ID is required"
            });
        }

        const [rows] = await db.query(
            "SELECT backup_file FROM backups WHERE backup_id = ? AND status = 'completed'",
            [backup_id]
        );

        if (!rows.length) {
            return res.status(404).json({
                success: false,
                message: "Backup not found"
            });
        }

        await createBackup("pre_restore", req.session.user.user_id);
        await restoreBackup(rows[0].backup_file);

        await logActivity(
            req,
            "BACKUP_RESTORED",
            `Backup restored: ${rows[0].backup_file}`
        );

        res.json({
            success: true,
            message: "Backup restored successfully"
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            success: false,
            message: "Backup restore failed"
        });
    }
};
