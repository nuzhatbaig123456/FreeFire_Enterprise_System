
const express = require("express");
const router = express.Router();

const {
    getMatches,
    addMatch
} = require("../controllers/matchController");

const {
    allowRoles
} = require("../middleware/authMiddleware");

// Logged-in users can view matches
router.get(
    "/",
    allowRoles("super_admin", "branch_admin", "user"),
    getMatches
);

// Only Super Admin and Branch Admin can schedule matches
router.post(
    "/",
    allowRoles("super_admin", "branch_admin"),
    addMatch
);

module.exports = router;
