
const express = require("express");
const router = express.Router();

const {
    getBranches,
    addBranch
} = require("../controllers/branchController");

const { allowRoles } = require("../middleware/authMiddleware");

// Only Super Admin can manage branches
router.get("/", allowRoles("super_admin"), getBranches);
router.post("/", allowRoles("super_admin"), addBranch);

module.exports = router;
