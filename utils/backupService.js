
const db = require("../config/db");
const fs = require("fs");
const path = require("path");

const backupDir = path.join(__dirname, "..", "backups");

const RESTORE_TABLES = [
    "branches",
    "users",
    "tournaments",
    "teams",
    "matches"
];

const DELETE_ORDER = [
    "matches",
    "teams",
    "tournaments",
    "users",
    "branches"
];

if (!fs.existsSync(backupDir)) {
    fs.mkdirSync(backupDir, { recursive: true });
}

async function createBackup(type = "manual", userId = null) {
    const [tables] = await db.query("SHOW TABLES");

    const backupData = {
        created_at: new Date().toISOString(),
        type,
        tables: {}
    };

    for (const row of tables) {
        const tableName = Object.values(row)[0];

        if (tableName === "backups") continue;

        const [structure] = await db.query(
            `SHOW CREATE TABLE \`${tableName}\``
        );

        const [records] = await db.query(
            `SELECT * FROM \`${tableName}\``
        );

        backupData.tables[tableName] = {
            structure: structure[0]["Create Table"],
            records
        };
    }

    const filename = `backup_${type}_${Date.now()}.json`;

    fs.writeFileSync(
        path.join(backupDir, filename),
        JSON.stringify(backupData, null, 2)
    );

    await db.query(
        `INSERT INTO backups
        (created_by, backup_file, backup_type, status)
        VALUES (?, ?, ?, ?)`,
        [userId, filename, type, "completed"]
    );

    return filename;
}

function convertDate(value) {
    if (
        typeof value === "string" &&
        /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}/.test(value)
    ) {
        return value.replace("T", " ").replace("Z", "").replace(/\.\d+$/, "");
    }

    return value;
}

async function restoreBackup(filename) {
    if (
        !filename ||
        path.basename(filename) !== filename ||
        !filename.endsWith(".json")
    ) {
        throw new Error("Invalid backup file");
    }

    const filePath = path.join(backupDir, filename);

    if (!fs.existsSync(filePath)) {
        throw new Error("Backup file not found");
    }

    const backupData = JSON.parse(
        fs.readFileSync(filePath, "utf8")
    );

    if (!backupData.tables) {
        throw new Error("Invalid backup data");
    }

    for (const tableName of RESTORE_TABLES) {
        if (
            !backupData.tables[tableName] ||
            !Array.isArray(backupData.tables[tableName].records)
        ) {
            throw new Error(`Invalid backup data: ${tableName}`);
        }
    }

    const connection = await db.getConnection();
    let transactionStarted = false;

    try {
        const validColumns = {};

        for (const tableName of RESTORE_TABLES) {
            const [columns] = await connection.query(
                `SHOW COLUMNS FROM \`${tableName}\``
            );

            validColumns[tableName] = new Set(
                columns.map(column => column.Field)
            );

            for (const record of backupData.tables[tableName].records) {
                for (const column of Object.keys(record)) {
                    if (!validColumns[tableName].has(column)) {
                        throw new Error(
                            `Invalid column: ${tableName}.${column}`
                        );
                    }
                }
            }
        }

        await connection.beginTransaction();
        transactionStarted = true;

        await connection.query("SET FOREIGN_KEY_CHECKS = 0");

        for (const tableName of DELETE_ORDER) {
            await connection.query(
                `DELETE FROM \`${tableName}\``
            );
        }

        for (const tableName of RESTORE_TABLES) {
            const records = backupData.tables[tableName].records;

            for (const record of records) {
                const columns = Object.keys(record);

                if (!columns.length) continue;

                const columnNames = columns
                    .map(column => `\`${column}\``)
                    .join(", ");

                const placeholders = columns
                    .map(() => "?")
                    .join(", ");

                const values = columns.map(
                    column => convertDate(record[column])
                );

                await connection.query(
                    `INSERT INTO \`${tableName}\`
                    (${columnNames})
                    VALUES (${placeholders})`,
                    values
                );
            }
        }

        await connection.query("SET FOREIGN_KEY_CHECKS = 1");
        await connection.commit();
        transactionStarted = false;

    } catch (error) {
        if (transactionStarted) {
            await connection.rollback();
        }

        await connection.query("SET FOREIGN_KEY_CHECKS = 1");
        throw error;

    } finally {
        connection.release();
    }
}

module.exports = {
    createBackup,
    restoreBackup
};
