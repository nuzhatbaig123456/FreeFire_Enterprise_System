
const db = require("../config/db");
const bcrypt = require("bcryptjs");
const logActivity = require("../utils/logActivity");

// CREATE BRANCH ADMIN
exports.createBranchAdmin = async (req, res) => {
    try {
        const { full_name, email, password, branch_id } = req.body;

        if (!full_name || !email || !password || !branch_id) {
            return res.status(400).json({
                success: false,
                message: "All fields are required"
            });
        }

        if (password.length < 8) {
            return res.status(400).json({
                success: false,
                message: "Password must be at least 8 characters"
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

        const [existing] = await db.query(
            "SELECT user_id FROM users WHERE email = ?",
            [email]
        );

        if (existing.length > 0) {
            return res.status(409).json({
                success: false,
                message: "Email already exists"
            });
        }

        const password_hash = await bcrypt.hash(password, 10);

        const [result] = await db.query(
            `INSERT INTO users
            (branch_id, full_name, email, password_hash, role)
            VALUES (?, ?, ?, ?, 'branch_admin')`,
            [branch_id, full_name, email, password_hash]
        );

        await logActivity(
            req,
            "BRANCH_ADMIN_CREATED",
            `Branch Admin created: ${full_name}`,
            branch_id
        );

        res.status(201).json({
            success: true,
            message: "Branch Admin created successfully",
            user_id: result.insertId
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            success: false,
            message: "Failed to create Branch Admin"
        });
    }
};


// CREATE NORMAL USER
exports.createNormalUser = async (req, res) => {
    try {
        const { full_name, email, password } = req.body;
        const currentUser = req.session.user;

        let branch_id = currentUser.branch_id;

        if (currentUser.role === "super_admin") {
            branch_id = req.body.branch_id;
        }

        if (!full_name || !email || !password || !branch_id) {
            return res.status(400).json({
                success: false,
                message: "All fields are required"
            });
        }

        if (password.length < 8) {
            return res.status(400).json({
                success: false,
                message: "Password must be at least 8 characters"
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

        const [existing] = await db.query(
            "SELECT user_id FROM users WHERE email = ?",
            [email]
        );

        if (existing.length > 0) {
            return res.status(409).json({
                success: false,
                message: "Email already exists"
            });
        }

        const password_hash = await bcrypt.hash(password, 10);

        const [result] = await db.query(
            `INSERT INTO users
            (branch_id, full_name, email, password_hash, role)
            VALUES (?, ?, ?, ?, 'user')`,
            [branch_id, full_name, email, password_hash]
        );

        await logActivity(
            req,
            "USER_CREATED",
            `New user created: ${full_name}`,
            branch_id
        );

        res.status(201).json({
            success: true,
            message: "User created successfully",
            user_id: result.insertId
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            success: false,
            message: "Failed to create user"
        });
    }
};
