# Step-by-Step Setup Guide

## Step 1: Install Prerequisites

### Install Node.js
1. Download from https://nodejs.org/
2. Install LTS version
3. Verify installation:
```bash
node --version
npm --version
```

### Install PostgreSQL
1. Download from https://www.postgresql.org/download/
2. Install and remember the password you set
3. Verify installation:
```bash
psql --version
```

## Step 2: Database Setup

1. Open PostgreSQL command line (psql) or pgAdmin

2. Create database:
```sql
CREATE DATABASE job_seeker_db;
```

3. Connect to database:
```sql
\c job_seeker_db
```

4. Run the schema from `database/schema.sql`:
```sql
-- Copy and paste the content from database/schema.sql
-- Or run: \i path/to/database/schema.sql
```

## Step 3: Backend Setup

1. Open terminal and navigate to backend folder:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file by copying `.env.example`:
```bash
copy .env.example .env
```

4. Edit `.env` file with your details:
```
PORT=5000
DB_HOST=localhost
DB_PORT=5432
DB_NAME=job_seeker_db
DB_USER=postgres
DB_PASSWORD=your_postgres_password

JWT_SECRET=my_secret_key_12345
JWT_EXPIRE=7d

EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your_email@gmail.com
EMAIL_PASSWORD=your_gmail_app_password
```

### Gmail Setup for OTP:
1. Go to Google Account settings
2. Enable 2-Step Verification
3. Go to App Passwords
4. Generate password for "Mail"
5. Use this password in `.env` file

5. Start backend server:
```bash
npm start
```

You should see: "Server running on port 5000" and "Database connected successfully"

## Step 4: Frontend Setup

1. Open NEW terminal and navigate to frontend folder:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start frontend:
```bash
npm start
```

Browser will automatically open at http://localhost:3000

## Step 5: Test the Application

### Test Registration Flow:

1. **Register as Agency**:
   - Go to http://localhost:3000/register
   - Fill form with user type "Agency"
   - Upload profile image
   - Submit
   - Check email for OTP
   - Enter OTP
   - Set password
   - Login

2. **Register as Job Seeker**:
   - Go to http://localhost:3000/register
   - Fill form with user type "Job Seeker"
   - Upload profile image and resume
   - Select the agency you created
   - Submit
   - Check email for OTP
   - Enter OTP
   - Set password
   - Login

3. **Test Agency Dashboard**:
   - Login as agency
   - See job seeker request
   - Accept the request

4. **Test Chat**:
   - Click "Chat" button
   - Send messages
   - Login as job seeker in another browser
   - Chat in real-time

## Common Issues and Solutions

### Issue 1: Database Connection Error
**Solution**: 
- Check PostgreSQL is running
- Verify credentials in `.env`
- Check database exists: `psql -U postgres -l`

### Issue 2: Email Not Sending
**Solution**:
- Verify Gmail app password is correct
- Check 2-factor authentication is enabled
- Try with different email service

### Issue 3: Port Already in Use
**Solution**:
- Backend: Change PORT in `.env`
- Frontend: Set PORT=3001 in frontend/.env

### Issue 4: File Upload Error
**Solution**:
- Check `backend/uploads` folder exists
- Create manually if needed: `mkdir uploads`

### Issue 5: CORS Error
**Solution**:
- Ensure backend is running on port 5000
- Check frontend API URL in `src/services/api.js`

## Verification Checklist

- [ ] PostgreSQL installed and running
- [ ] Database created and schema loaded
- [ ] Backend dependencies installed
- [ ] `.env` file configured
- [ ] Backend server running (port 5000)
- [ ] Frontend dependencies installed
- [ ] Frontend running (port 3000)
- [ ] Can access registration page
- [ ] Email OTP working
- [ ] Can login
- [ ] Dashboard loads
- [ ] Chat works

## Development Tips

1. **Backend logs**: Check terminal running backend for errors
2. **Frontend logs**: Check browser console (F12)
3. **Database queries**: Use pgAdmin or psql to check data
4. **API testing**: Use Postman or Thunder Client
5. **File uploads**: Check `backend/uploads/` folder

## Next Steps

After successful setup:
1. Test all features thoroughly
2. Create multiple users to test interactions
3. Test edge cases (wrong OTP, file types, etc.)
4. Review code and understand flow
5. Add additional features if needed

## Support

If you encounter issues:
1. Check error messages in terminal
2. Check browser console
3. Verify all steps completed
4. Check database has data
5. Ensure all services are running
