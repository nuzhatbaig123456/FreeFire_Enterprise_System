
const db = require("../config/db");
const logActivity = require("../utils/logActivity");

// GET MATCHES
exports.getMatches = async (req, res) => {
    try {
        const user = req.session.user;

        let query = `
            SELECT
                matches.*,
                tournaments.tournament_name,
                team1.team_name AS team1_name,
                team2.team_name AS team2_name
            FROM matches
            JOIN tournaments
                ON matches.tournament_id = tournaments.tournament_id
            JOIN teams AS team1
                ON matches.team1_id = team1.team_id
            JOIN teams AS team2
                ON matches.team2_id = team2.team_id
        `;

        let values = [];

        if (user.role !== "super_admin") {
            query += " WHERE matches.branch_id = ?";
            values.push(user.branch_id);
        }

        query += " ORDER BY matches.match_date DESC";

        const [matches] = await db.query(query, values);

        res.json({
            success: true,
            matches
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            success: false,
            message: "Failed to load matches"
        });
    }
};


// SCHEDULE MATCH
exports.addMatch = async (req, res) => {
    try {
        const user = req.session.user;

        const {
            tournament_id,
            team1_id,
            team2_id,
            match_date
        } = req.body;

        if (!tournament_id || !team1_id || !team2_id || !match_date) {
            return res.status(400).json({
                success: false,
                message: "All match fields are required"
            });
        }

        if (Number(team1_id) === Number(team2_id)) {
            return res.status(400).json({
                success: false,
                message: "Please select two different teams"
            });
        }

        const [tournaments] = await db.query(
            `SELECT tournament_id, branch_id
             FROM tournaments
             WHERE tournament_id = ?`,
            [tournament_id]
        );

        if (tournaments.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Tournament not found"
            });
        }

        const tournament = tournaments[0];

        const [teams] = await db.query(
            `SELECT team_id, branch_id, tournament_id
             FROM teams
             WHERE team_id IN (?, ?)`,
            [team1_id, team2_id]
        );

        if (teams.length !== 2) {
            return res.status(400).json({
                success: false,
                message: "One or both teams were not found"
            });
        }

        const validTeams = teams.every(team =>
            Number(team.branch_id) === Number(tournament.branch_id) &&
            Number(team.tournament_id) === Number(tournament.tournament_id)
        );

        if (!validTeams) {
            return res.status(400).json({
                success: false,
                message: "Both teams must belong to the selected tournament"
            });
        }

        if (
            user.role !== "super_admin" &&
            Number(tournament.branch_id) !== Number(user.branch_id)
        ) {
            return res.status(403).json({
                success: false,
                message: "You cannot schedule matches in another branch"
            });
        }

        const formattedDate = match_date.replace("T", " ");

        const [result] = await db.query(
            `INSERT INTO matches
            (branch_id, tournament_id, team1_id, team2_id, match_date)
            VALUES (?, ?, ?, ?, ?)`,
            [
                tournament.branch_id,
                tournament_id,
                team1_id,
                team2_id,
                formattedDate
            ]
        );

        await logActivity(
            req,
            "MATCH_SCHEDULED",
            `Match scheduled between teams ${team1_id} and ${team2_id}`,
            tournament.branch_id
        );

        res.status(201).json({
            success: true,
            message: "Match scheduled successfully",
            match_id: result.insertId
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            success: false,
            message: "Failed to schedule match"
        });
    }
};
