const express = require("express");
const router = express.Router();

const {
    getBackups,
    createManualBackup,
    restoreSelectedBackup
} = require("../controllers/backupController");

const { allowRoles } = require("../middleware/authMiddleware");

router.get("/", allowRoles("super_admin"), getBackups);
router.post("/create", allowRoles("super_admin"), createManualBackup);
router.post("/restore", allowRoles("super_admin"), restoreSelectedBackup);

module.exports = router;