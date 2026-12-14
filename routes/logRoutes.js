
const express = require("express");
const router = express.Router();

const { getLogs } = require("../controllers/logController");
const { allowRoles } = require("../middleware/authMiddleware");

// Only Super Admin can view activity logs
router.get(
    "/",
    allowRoles("super_admin"),
    getLogs
);

module.exports = router;
