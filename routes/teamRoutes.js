
const express = require("express");
const router = express.Router();

const {
    getTeams,
    addTeam
} = require("../controllers/teamController");

const {
    allowRoles
} = require("../middleware/authMiddleware");

// Logged-in users can view teams
router.get(
    "/",
    allowRoles("super_admin", "branch_admin", "user"),
    getTeams
);

// Only Super Admin and Branch Admin can register teams
router.post(
    "/",
    allowRoles("super_admin", "branch_admin"),
    addTeam
);

module.exports = router;
