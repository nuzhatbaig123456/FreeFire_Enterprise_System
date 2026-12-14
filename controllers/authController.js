
const db = require("../config/db");
const bcrypt = require("bcryptjs");
const logActivity = require("../utils/logActivity");

// Login protection settings
const MAX_ATTEMPTS = 5;
const LOCK_TIME = 15 * 60 * 1000;
const loginAttempts = new Map();

function getLoginKey(email, ip) {
    return `${email.toLowerCase().trim()}_${ip}`;
}

// LOGIN
exports.login = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: "Email and password are required"
            });
        }

        const normalizedEmail = email.toLowerCase().trim();
        const ip = req.ip || "unknown";
        const key = getLoginKey(normalizedEmail, ip);

        // Check login lock
        const attemptData = loginAttempts.get(key);

        if (attemptData && attemptData.lockUntil > Date.now()) {
            const remaining = Math.ceil(
                (attemptData.lockUntil - Date.now()) / 60000
            );

            await logActivity(
                req,
                "LOGIN_BLOCKED",
                `Login blocked for email: ${normalizedEmail}`
            );

            return res.status(429).json({
                success: false,
                message: `Too many failed attempts. Try again after ${remaining} minute(s).`
            });
        }

        // Reset expired lock
        if (attemptData && attemptData.lockUntil <= Date.now()) {
            loginAttempts.delete(key);
        }

        const [users] = await db.query(
            "SELECT * FROM users WHERE email = ? LIMIT 1",
            [normalizedEmail]
        );

        if (users.length === 0) {
            await logActivity(
                req,
                "FAILED_LOGIN",
                `Failed login attempt for email: ${normalizedEmail}`
            );

            recordFailedAttempt(key);

            return res.status(401).json({
                success: false,
                message: "Invalid email or password"
            });
        }

        const user = users[0];

        if (user.status !== "active") {
            await logActivity(
                req,
                "FAILED_LOGIN",
                "Login attempt on inactive account",
                user.branch_id
            );

            return res.status(403).json({
                success: false,
                message: "Account is inactive"
            });
        }

        const validPassword = await bcrypt.compare(
            password,
            user.password_hash
        );

        if (!validPassword) {
            req.session.user = {
                user_id: user.user_id,
                branch_id: user.branch_id
            };

            await logActivity(
                req,
                "FAILED_LOGIN",
                "Incorrect password",
                user.branch_id
            );

            delete req.session.user;

            recordFailedAttempt(key);

            return res.status(401).json({
                success: false,
                message: "Invalid email or password"
            });
        }

        // Successful login: clear failed attempts
        loginAttempts.delete(key);

        req.session.user = {
            user_id: user.user_id,
            full_name: user.full_name,
            email: user.email,
            role: user.role,
            branch_id: user.branch_id
        };

        await logActivity(
            req,
            "LOGIN",
            "User logged in successfully"
        );

        res.json({
            success: true,
            message: "Login successful",
            user: req.session.user
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            success: false,
            message: "Server error"
        });
    }
};

// RECORD FAILED ATTEMPT
function recordFailedAttempt(key) {
    let data = loginAttempts.get(key) || {
        count: 0,
        lockUntil: 0
    };

    data.count++;

    if (data.count >= MAX_ATTEMPTS) {
        data.lockUntil = Date.now() + LOCK_TIME;
    }

    loginAttempts.set(key, data);
}

// LOGOUT
exports.logout = (req, res) => {
    logActivity(
        req,
        "LOGOUT",
        "User logged out successfully"
    );

    req.session.destroy((error) => {
        if (error) {
            return res.status(500).json({
                success: false,
                message: "Logout failed"
            });
        }

        res.clearCookie("connect.sid");

        res.json({
            success: true,
            message: "Logged out successfully"
        });
    });
};

// CURRENT USER
exports.getCurrentUser = (req, res) => {
    if (!req.session.user) {
        return res.status(401).json({
            success: false,
            message: "Not logged in"
        });
    }

    res.json({
        success: true,
        user: req.session.user
    });
};
