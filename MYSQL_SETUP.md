# 🗄️ MySQL Database Setup Guide

## ✅ MySQL Conversion Complete!

Your project has been successfully converted from PostgreSQL to MySQL!

---

## 📋 Current Status

✅ **Backend**: Converted to MySQL (mysql2 package)
✅ **Schema**: MySQL schema created
✅ **Controllers**: Updated for MySQL syntax
✅ **Server**: Running on port 5000
⚠️ **Database**: Needs to be created

---

## 🚀 Quick Setup (3 Steps)

### Step 1: Create Database

Open Command Prompt or PowerShell and run:

```bash
mysql -u root -p
```

When prompted, enter your MySQL password (or just press Enter if no password).

Then run:

```sql
CREATE DATABASE job_seeker_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
EXIT;
```

### Step 2: Import Schema

```bash
mysql -u root -p job_seeker_db < database/schema-mysql.sql
```

Or if you're in the project directory:

```bash
cd database
mysql -u root -p job_seeker_db < schema-mysql.sql
```

### Step 3: Update Password (if needed)

If your MySQL root user has a password, edit `backend/.env`:

```env
DB_PASSWORD=your_mysql_password
```

---

## 🎯 Alternative: Using MySQL Workbench (GUI)

### Step 1: Open MySQL Workbench
- Launch MySQL Workbench
- Connect to your local MySQL server

### Step 2: Create Database
1. Click "Create a new schema" button (cylinder icon)
2. Schema Name: `job_seeker_db`
3. Charset: `utf8mb4`
4. Collation: `utf8mb4_unicode_ci`
5. Click "Apply"

### Step 3: Import Schema
1. Select `job_seeker_db` database
2. Go to File → Run SQL Script
3. Browse to `database/schema-mysql.sql`
4. Click "Run"

---

## 🔧 Configuration Details

### Current .env Settings:
```env
DB_HOST=localhost
DB_PORT=3306
DB_NAME=job_seeker_db
DB_USER=root
DB_PASSWORD=
```

### If Using XAMPP:
- MySQL is included with XAMPP
- Default user: `root`
- Default password: (empty)
- Port: `3306`

### If Using WAMP:
- MySQL is included with WAMP
- Default user: `root`
- Default password: (empty)
- Port: `3306`

### If Using Standalone MySQL:
- Use the password you set during installation
- Update `DB_PASSWORD` in `.env`

---

## ✅ Verify Installation

### Test Database Connection:

```bash
cd backend
node test-connection.js
```

You should see:
```
✅ MySQL Database connected successfully!
Current time from DB: [timestamp]
```

### Check Tables Created:

```bash
mysql -u root -p job_seeker_db -e "SHOW TABLES;"
```

You should see:
```
+---------------------------+
| Tables_in_job_seeker_db   |
+---------------------------+
| agency_requests           |
| chat_messages             |
| users                     |
+---------------------------+
```

---

## 🎯 Complete Setup Commands (Copy-Paste)

### For Windows Command Prompt:

```cmd
REM Create database
mysql -u root -p -e "CREATE DATABASE job_seeker_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;"

REM Import schema
mysql -u root -p job_seeker_db < database\schema-mysql.sql

REM Verify
mysql -u root -p job_seeker_db -e "SHOW TABLES;"
```

### For PowerShell:

```powershell
# Create database
mysql -u root -p -e "CREATE DATABASE job_seeker_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;"

# Import schema
Get-Content database\schema-mysql.sql | mysql -u root -p job_seeker_db

# Verify
mysql -u root -p job_seeker_db -e "SHOW TABLES;"
```

---

## 📊 Database Schema

### Tables Created:

1. **users**
   - User information (agencies and job seekers)
   - Profile images and resumes
   - OTP verification

2. **agency_requests**
   - Connection requests between job seekers and agencies
   - Status tracking (pending/accepted/declined)

3. **chat_messages**
   - Real-time chat messages
   - Message history
   - Read receipts

---

## 🔍 Troubleshooting

### Error: "mysql: command not found"

**Solution**: Add MySQL to PATH

1. Find MySQL installation (usually `C:\Program Files\MySQL\MySQL Server 8.0\bin`)
2. Add to System PATH:
   - Right-click "This PC" → Properties
   - Advanced System Settings → Environment Variables
   - Edit "Path" → Add MySQL bin folder
   - Restart Command Prompt

### Error: "Access denied for user 'root'"

**Solution**: Check password

1. Try with empty password (just press Enter)
2. Or use the password you set during MySQL installation
3. Update `backend/.env` with correct password

### Error: "Can't connect to MySQL server"

**Solution**: Start MySQL service

**Windows Services:**
1. Press Win+R
2. Type `services.msc`
3. Find "MySQL" or "MySQL80"
4. Right-click → Start

**XAMPP:**
- Open XAMPP Control Panel
- Start MySQL

**WAMP:**
- Open WAMP
- Start MySQL service

### Error: "Unknown database 'job_seeker_db'"

**Solution**: Create the database first

```bash
mysql -u root -p -e "CREATE DATABASE job_seeker_db;"
```

---

## 🎨 What Changed from PostgreSQL?

### Package Changes:
- ❌ Removed: `pg` (PostgreSQL)
- ✅ Added: `mysql2` (MySQL)

### SQL Syntax Changes:
- `$1, $2` → `?` (parameterized queries)
- `RETURNING` → `insertId` (get inserted ID)
- `result.rows` → `result[0]` (query results)
- `SERIAL` → `AUTO_INCREMENT`
- `TEXT[]` → `JSON` (for arrays)
- `NOW()` → `NOW()` (same)

### Connection Changes:
- Pool connection method updated
- Query syntax updated
- Result handling updated

---

## 🚀 After Setup

Once database is created and schema is imported:

1. **Restart Backend** (if needed):
   ```bash
   cd backend
   npm start
   ```

2. **Open Frontend**:
   ```
   http://localhost:3000
   ```

3. **Test Registration**:
   - Register as Agency
   - Register as Job Seeker
   - Check backend console for OTP

4. **Everything Should Work!** ✨

---

## 📝 Quick Reference

### MySQL Commands:

```sql
-- Show databases
SHOW DATABASES;

-- Use database
USE job_seeker_db;

-- Show tables
SHOW TABLES;

-- Describe table structure
DESCRIBE users;

-- View data
SELECT * FROM users;
SELECT * FROM agency_requests;
SELECT * FROM chat_messages;

-- Delete all data (for testing)
TRUNCATE TABLE chat_messages;
TRUNCATE TABLE agency_requests;
TRUNCATE TABLE users;
```

---

## ✅ Checklist

- [ ] MySQL installed
- [ ] MySQL service running
- [ ] Database created (`job_seeker_db`)
- [ ] Schema imported (3 tables)
- [ ] Password configured in `.env`
- [ ] Test connection successful
- [ ] Backend server running
- [ ] Frontend server running
- [ ] Ready to test!

---

## 🎉 Benefits of MySQL

✅ **Widely Used**: Industry standard
✅ **Easy Setup**: Simple installation
✅ **Good Performance**: Fast queries
✅ **Great Tools**: MySQL Workbench, phpMyAdmin
✅ **Compatible**: Works with XAMPP, WAMP
✅ **Well Documented**: Lots of resources

---

**Your project is now using MySQL! Just create the database and you're ready to go! 🚀**
