
const db = require("../config/db");
const logActivity = require("../utils/logActivity");

// GET TEAMS
exports.getTeams = async (req, res) => {
    try {
        const user = req.session.user;

        let query = `
            SELECT teams.*, tournaments.tournament_name
            FROM teams
            JOIN tournaments
            ON teams.tournament_id = tournaments.tournament_id
        `;

        let values = [];

        if (user.role !== "super_admin") {
            query += " WHERE teams.branch_id = ?";
            values.push(user.branch_id);
        }

        query += " ORDER BY teams.team_id DESC";

        const [teams] = await db.query(query, values);

        res.json({
            success: true,
            teams
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            success: false,
            message: "Failed to load teams"
        });
    }
};


// REGISTER TEAM
exports.addTeam = async (req, res) => {
    try {
        const user = req.session.user;

        const {
            tournament_id,
            team_name,
            captain_name,
            contact_email
        } = req.body;

        if (!tournament_id || !team_name || !captain_name) {
            return res.status(400).json({
                success: false,
                message: "Tournament, team name and captain name are required"
            });
        }

        const [tournaments] = await db.query(
            "SELECT tournament_id, branch_id FROM tournaments WHERE tournament_id = ?",
            [tournament_id]
        );

        if (tournaments.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Tournament not found"
            });
        }

        const tournament = tournaments[0];

        if (
            user.role !== "super_admin" &&
            Number(tournament.branch_id) !== Number(user.branch_id)
        ) {
            return res.status(403).json({
                success: false,
                message: "You cannot register a team in another branch"
            });
        }

        const [result] = await db.query(
            `INSERT INTO teams
            (branch_id, tournament_id, team_name, captain_name, contact_email)
            VALUES (?, ?, ?, ?, ?)`,
            [
                tournament.branch_id,
                tournament.tournament_id,
                team_name,
                captain_name,
                contact_email || null
            ]
        );

        await logActivity(
            req,
            "TEAM_REGISTERED",
            `Team registered: ${team_name}`,
            tournament.branch_id
        );

        res.status(201).json({
            success: true,
            message: "Team registered successfully",
            team_id: result.insertId
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            success: false,
            message: "Failed to register team"
        });
    }
};
