# 🗄️ Database Setup Guide

## Current Issue
The backend cannot connect to PostgreSQL. You need to:
1. Ensure PostgreSQL is installed
2. Update the database password in `.env`
3. Create the database
4. Run the schema

---

## Step 1: Check PostgreSQL Installation

Open Command Prompt or PowerShell and run:
```bash
psql --version
```

If you see a version number, PostgreSQL is installed. If not, download from:
https://www.postgresql.org/download/windows/

---

## Step 2: Find Your PostgreSQL Password

During PostgreSQL installation, you set a password for the `postgres` user.

**Common default passwords:**
- postgres
- admin
- root
- (the password you set during installation)

---

## Step 3: Update Backend Configuration

Edit `backend/.env` file and update the password:

```env
DB_PASSWORD=your_actual_postgres_password
```

Replace `your_actual_postgres_password` with your PostgreSQL password.

---

## Step 4: Test Database Connection

Run this command from the backend folder:
```bash
node test-connection.js
```

If successful, you'll see: ✅ Database connected successfully!

---

## Step 5: Create Database

### Option A: Using Command Line (psql)

```bash
# Open Command Prompt or PowerShell
psql -U postgres

# Enter your password when prompted
# Then run:
CREATE DATABASE job_seeker_db;

# Verify it was created:
\l

# Exit:
\q
```

### Option B: Using pgAdmin (GUI)

1. Open pgAdmin (installed with PostgreSQL)
2. Enter your master password
3. Expand "Servers" → "PostgreSQL"
4. Right-click "Databases" → "Create" → "Database"
5. Name: `job_seeker_db`
6. Click "Save"

---

## Step 6: Run Database Schema

### Option A: Using psql Command Line

```bash
# Connect to the database
psql -U postgres -d job_seeker_db

# Run the schema file
\i C:/Users/kushw/OneDrive/Desktop/Assesmentfinal/database/schema.sql

# Or copy-paste the content from database/schema.sql

# Verify tables were created:
\dt

# You should see:
# - users
# - agency_requests
# - chat_messages
```

### Option B: Using pgAdmin

1. In pgAdmin, expand "Databases" → "job_seeker_db"
2. Right-click "job_seeker_db" → "Query Tool"
3. Open `database/schema.sql` in a text editor
4. Copy all the content
5. Paste into pgAdmin Query Tool
6. Click "Execute" (F5) or the play button
7. Check "Tables" to verify they were created

---

## Step 7: Verify Setup

Run the test again:
```bash
cd backend
node test-connection.js
```

You should see: ✅ Database connected successfully!

---

## Step 8: Restart Backend Server

The backend server is already running. Once you fix the password in `.env`, it should work automatically.

You can verify by trying to register a user at:
http://localhost:3000/register

---

## Quick Setup Commands (All-in-One)

If you know your PostgreSQL password, run these commands:

```bash
# 1. Update backend/.env with your password

# 2. Create database
psql -U postgres -c "CREATE DATABASE job_seeker_db;"

# 3. Run schema
psql -U postgres -d job_seeker_db -f database/schema.sql

# 4. Test connection
cd backend
node test-connection.js
```

---

## Troubleshooting

### "psql: command not found"
PostgreSQL is not installed or not in PATH.
- Install from: https://www.postgresql.org/download/
- Or add to PATH: `C:\Program Files\PostgreSQL\15\bin`

### "password authentication failed"
Wrong password in `backend/.env`
- Update `DB_PASSWORD` with correct password
- Try common passwords: postgres, admin, root

### "database does not exist"
Database not created yet
- Run: `psql -U postgres -c "CREATE DATABASE job_seeker_db;"`

### "relation does not exist"
Schema not loaded
- Run the schema.sql file in the database

---

## Alternative: Use Different Database Credentials

If you want to create a new database user:

```sql
-- Connect as postgres user
psql -U postgres

-- Create new user
CREATE USER job_seeker_user WITH PASSWORD 'newpassword123';

-- Create database
CREATE DATABASE job_seeker_db OWNER job_seeker_user;

-- Grant privileges
GRANT ALL PRIVILEGES ON DATABASE job_seeker_db TO job_seeker_user;
```

Then update `backend/.env`:
```env
DB_USER=job_seeker_user
DB_PASSWORD=newpassword123
```

---

## Current Status

✅ Backend server running on port 5000
✅ Frontend server running on port 3000
❌ Database connection needs configuration

**Next Step**: Update `backend/.env` with correct PostgreSQL password

---

## Need Help?

1. Check PostgreSQL is running:
   - Windows: Services → PostgreSQL should be "Running"
   - Or: Task Manager → Services → postgresql-x64-15

2. Reset PostgreSQL password (if forgotten):
   - Reinstall PostgreSQL
   - Or search "reset postgres password windows"

3. Use SQLite instead (simpler, no password needed):
   - Let me know if you want to switch to SQLite
