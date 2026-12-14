
const db = require("../config/db");
const logActivity = require("../utils/logActivity");

// GET BRANCHES
exports.getBranches = async (req, res) => {
    try {
        const [branches] = await db.query(
            "SELECT * FROM branches ORDER BY branch_id DESC"
        );

        res.json({
            success: true,
            branches
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            success: false,
            message: "Failed to load branches"
        });
    }
};

// ADD BRANCH
exports.addBranch = async (req, res) => {
    try {
        const { branch_name, branch_code, city, address } = req.body;

        if (!branch_name || !branch_code || !city) {
            return res.status(400).json({
                success: false,
                message: "Branch name, code and city are required"
            });
        }

        const [result] = await db.query(
            `INSERT INTO branches
            (branch_name, branch_code, city, address)
            VALUES (?, ?, ?, ?)`,
            [branch_name, branch_code, city, address || null]
        );

        await logActivity(
            req,
            "BRANCH_CREATED",
            `New branch created: ${branch_name}`,
            result.insertId
        );

        res.status(201).json({
            success: true,
            message: "Branch added successfully",
            branch_id: result.insertId
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            success: false,
            message: "Failed to add branch. Check if branch code already exists."
        });
    }
};
