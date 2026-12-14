
const db = require("../config/db");
const logActivity = require("../utils/logActivity");

// GET TOURNAMENTS
exports.getTournaments = async (req, res) => {
    try {
        const user = req.session.user;

        let query = "SELECT * FROM tournaments";
        let values = [];

        if (user.role !== "super_admin") {
            query += " WHERE branch_id = ?";
            values.push(user.branch_id);
        }

        query += " ORDER BY tournament_id DESC";

        const [tournaments] = await db.query(query, values);

        res.json({
            success: true,
            tournaments
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            success: false,
            message: "Failed to load tournaments"
        });
    }
};


// ADD TOURNAMENT
exports.addTournament = async (req, res) => {
    try {
        const user = req.session.user;

        const {
            tournament_name,
            start_date,
            end_date,
            entry_fee,
            prize_pool
        } = req.body;

        let branch_id = user.branch_id;

        if (user.role === "super_admin") {
            branch_id = req.body.branch_id;
        }

        if (!tournament_name || !start_date || !end_date || !branch_id) {
            return res.status(400).json({
                success: false,
                message: "Tournament name, dates and branch are required"
            });
        }

        if (new Date(end_date) < new Date(start_date)) {
            return res.status(400).json({
                success: false,
                message: "End date cannot be before start date"
            });
        }

        const [branches] = await db.query(
            "SELECT branch_id FROM branches WHERE branch_id = ? AND status = 'active'",
            [branch_id]
        );

        if (branches.length === 0) {
            return res.status(400).json({
                success: false,
                message: "Active branch not found"
            });
        }

        const [result] = await db.query(
            `INSERT INTO tournaments
            (branch_id, tournament_name, start_date, end_date, entry_fee, prize_pool)
            VALUES (?, ?, ?, ?, ?, ?)`,
            [
                branch_id,
                tournament_name,
                start_date,
                end_date,
                entry_fee || 0,
                prize_pool || 0
            ]
        );

        await logActivity(
            req,
            "TOURNAMENT_CREATED",
            `Tournament created: ${tournament_name}`,
            branch_id
        );

        res.status(201).json({
            success: true,
            message: "Tournament added successfully",
            tournament_id: result.insertId
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            success: false,
            message: "Failed to add tournament"
        });
    }
};
