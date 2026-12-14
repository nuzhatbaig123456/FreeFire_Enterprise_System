
const express = require("express");
const router = express.Router();

const {
    createBranchAdmin,
    createNormalUser
} = require("../controllers/userController");

const { allowRoles } = require("../middleware/authMiddleware");

// Super Admin creates Branch Admin
router.post(
    "/branch-admin",
    allowRoles("super_admin"),
    createBranchAdmin
);

// Super Admin or Branch Admin creates Normal User
router.post(
    "/normal-user",
    allowRoles("super_admin", "branch_admin"),
    createNormalUser
);

module.exports = router;
