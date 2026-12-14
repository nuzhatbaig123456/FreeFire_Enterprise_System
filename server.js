
const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const session = require("express-session");
const path = require("path");
const cron = require("node-cron");

dotenv.config();

const app = express();

const authRoutes = require("./routes/authRoutes");
const branchRoutes = require("./routes/branchRoutes");
const userRoutes = require("./routes/userRoutes");
const tournamentRoutes = require("./routes/tournamentRoutes");
const teamRoutes = require("./routes/teamRoutes");
const matchRoutes = require("./routes/matchRoutes");
const logRoutes = require("./routes/logRoutes");
const backupRoutes = require("./routes/backupRoutes");

const { createBackup } = require("./utils/backupService");

app.use(cors({
    origin: "http://localhost:3000",
    credentials: true
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(session({
    secret: process.env.SESSION_SECRET || "freefire-development-secret",
    name: "freefire.sid",
    resave: false,
    saveUninitialized: false,
    cookie: {
        httpOnly: true,
        sameSite: "lax",
        secure: false,
        maxAge: 1000 * 60 * 60
    }
}));

app.use("/api/auth", authRoutes);
app.use("/api/branches", branchRoutes);
app.use("/api/users", userRoutes);
app.use("/api/tournaments", tournamentRoutes);
app.use("/api/teams", teamRoutes);
app.use("/api/matches", matchRoutes);
app.use("/api/logs", logRoutes);
app.use("/api/backups", backupRoutes);

app.use(express.static(path.join(__dirname, "public")));

// Automatic backup daily at midnight
cron.schedule("0 0 * * *", async () => {
    try {
        await createBackup("automatic", null);
        console.log("Daily automatic backup completed");
    } catch (error) {
        console.error("Automatic backup failed:", error.message);
    }
});

app.get("/", (req, res) => {
    res.send("Free Fire Enterprise Management System is Running!");
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
