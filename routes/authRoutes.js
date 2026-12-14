
const express = require("express");
const router = express.Router();

const {
    login,
    logout,
    getCurrentUser
} = require("../controllers/authController");

const { isAuthenticated } = require("../middleware/authMiddleware");

router.post("/login", login);
router.post("/logout", isAuthenticated, logout);
router.get("/me", isAuthenticated, getCurrentUser);

module.exports = router;
