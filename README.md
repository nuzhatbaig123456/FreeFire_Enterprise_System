# Free Fire Enterprise Management System

## 1. Project Overview

Free Fire Enterprise Management System is a web-based enterprise application designed to manage multiple gaming branches through one centralized database.

The system provides centralized administration, branch-level management, tournament registration, team management, match scheduling, activity monitoring, and backup and recovery.

## 2. Main Features

- Multi-Branch Management
- Super Admin Management
- Branch Admin Management
- User Management
- Tournament Management
- Team Registration
- Match Scheduling
- Activity Logs
- Manual Backup and Restore
- Automatic Daily Backups
- Role-Based Access Control
- Branch Data Isolation
- Login Security

## 3. Technologies Used

- HTML
- CSS
- JavaScript
- Node.js
- Express.js
- MySQL
- MySQL Workbench
- bcryptjs
- Express Session
- Node-Cron

## 4. Project Structure

- `config/` – Database configuration
- `controllers/` – Application logic
- `middleware/` – Authentication and authorization
- `routes/` – API routes
- `public/` – Frontend pages
- `utils/` – Backup and activity log utilities
- `backups/` – Generated database backup files
- `Security_Reports/` – Attack testing and recovery reports
- `Screenshots/` – Project module screenshots
- `server.js` – Main application server
- `README.md` – Project documentation
- `freefire_enterprise.sql` – Database structure and data
- `FreeFire_Enterprise_ER_Diagram.mwb` – ER diagram model
- `ER_Diagram.png` – ER diagram image

## 5. Database Setup

1. Open MySQL Workbench.
2. Create the database named `freefire_enterprise`.
3. Import the provided `freefire_enterprise.sql` file.
4. Make sure MySQL Server is running.
5. Configure database credentials in the `.env` file.

## 6. Environment Configuration

Create a `.env` file in the project root directory.

Add your local settings:

```env
SESSION_SECRET=your_session_secret
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=freefire_enterprise
```

Replace `your_mysql_password` with your own MySQL password.

**Important:** Never upload or share the `.env` file.

## 7. Installation

Open the project folder in VS Code and run:

```bash
npm install
```

## 8. Start the Application

Run:

```bash
node server.js
```

Open the application in your browser:

`http://localhost:3000/login.html`

## 9. Demo Accounts

The following accounts are available for testing:

- Super Admin: `admin@freefire.com`
- Branch Admin: `nuzhat123@gmail.com`
- Normal User: `abid123@gmail.com`

Demo passwords will be provided separately to the project evaluator.

## 10. Security Features

- Password hashing using bcryptjs
- Parameterized SQL queries
- Role-based authorization
- Branch-level data isolation
- Login attempt protection
- Activity logging
- Manual backup and restore
- Automatic daily backups

## 11. Backup and Recovery

The system supports manual backups and automatic daily backups.

Backup files are stored separately in the `backups/` directory. Super Admin can view backup history and restore a selected backup.

## 12. Security Testing

Security testing was performed against the local project environment.

The testing and recovery documentation is available in the `Security_Reports/` directory.

## 13. Project Purpose

This project demonstrates centralized enterprise management, secure multi-branch operations, relational database management, role-based access control, activity monitoring, backup, and recovery.