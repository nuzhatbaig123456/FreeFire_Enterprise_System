
const express = require("express");
const router = express.Router();

const {
    getTournaments,
    addTournament
} = require("../controllers/tournamentController");

const {
    allowRoles
} = require("../middleware/authMiddleware");

// Logged-in users can view their branch tournaments
router.get(
    "/",
    allowRoles("super_admin", "branch_admin", "user"),
    getTournaments
);

// Only Super Admin and Branch Admin can add tournaments
router.post(
    "/",
    allowRoles("super_admin", "branch_admin"),
    addTournament
);

module.exports = router;
