# 🚀 Quick Start Guide

## ✅ Project is Running!

### Backend Server
- **Status**: Running on http://localhost:5000
- **Location**: `backend/` folder
- **Console**: Check backend terminal for logs

### Frontend Server
- **Status**: Running on http://localhost:3000
- **Location**: `frontend/` folder
- **Browser**: Should open automatically

---

## 📝 Important Notes

### 1. Database Setup Required
Before using the application, you need to set up PostgreSQL:

```bash
# Open PostgreSQL command line or pgAdmin
# Create database
CREATE DATABASE job_seeker_db;

# Connect to database
\c job_seeker_db

# Run the schema (copy content from database/schema.sql)
```

### 2. Email Configuration (Optional)
Currently, OTP emails are logged to the **backend console** instead of being sent.

**To see your OTP:**
- Check the backend terminal after registration
- Look for the OTP code in the console output

**To enable real email sending:**
1. Edit `backend/.env`
2. Add your Gmail credentials:
   ```
   EMAIL_USER=your_email@gmail.com
   EMAIL_PASSWORD=your_gmail_app_password
   ```
3. Restart backend server

---

## 🎯 How to Use the Application

### Step 1: Register as Agency
1. Go to http://localhost:3000/register
2. Fill in the form:
   - First Name: John
   - Last Name: Agency
   - Email: agency@test.com
   - Phone: 1234567890
   - Gender: Male
   - User Type: **Agency**
   - Hobbies: Select any
   - Profile Image: Upload a PNG/JPEG
3. Click Register
4. **Check backend console** for OTP
5. Enter OTP on verification page
6. Set password (e.g., "password123")
7. Login with email and password

### Step 2: Register as Job Seeker
1. Go to http://localhost:3000/register
2. Fill in the form:
   - First Name: Jane
   - Last Name: Seeker
   - Email: seeker@test.com
   - Phone: 9876543210
   - Gender: Female
   - User Type: **Job Seeker**
   - Hobbies: Select any
   - Profile Image: Upload a PNG/JPEG
   - Resume: Upload a PDF/DOCX
   - Select Agency: Choose "John Agency"
3. Click Register
4. **Check backend console** for OTP
5. Enter OTP on verification page
6. Set password
7. Login

### Step 3: Agency Accepts Job Seeker
1. Login as Agency (agency@test.com)
2. See job seeker request on dashboard
3. Click **Accept** button
4. Status changes to "accepted"

### Step 4: Start Chatting
1. Click **Chat** button on the job seeker card
2. Send messages in real-time
3. Open another browser/incognito window
4. Login as Job Seeker (seeker@test.com)
5. Click **Chat with Agency**
6. Chat in real-time between both users!

---

## 🔧 Troubleshooting

### Backend Not Connecting to Database
**Error**: "Database connection error"

**Solution**:
1. Make sure PostgreSQL is installed and running
2. Create the database: `CREATE DATABASE job_seeker_db;`
3. Update `backend/.env` with correct credentials:
   ```
   DB_USER=postgres
   DB_PASSWORD=your_postgres_password
   ```
4. Restart backend server

### Can't See OTP
**Solution**: Check the backend terminal/console. OTP is printed there in development mode.

### Port Already in Use
**Error**: "Port 5000 is already in use"

**Solution**:
1. Stop the backend process
2. Change PORT in `backend/.env` to 5001
3. Update frontend API URL in `frontend/src/services/api.js`

### File Upload Not Working
**Solution**:
1. Check `backend/uploads/` folder exists
2. Create it manually if needed
3. Restart backend server

---

## 📊 Testing Checklist

- [ ] Backend running on port 5000
- [ ] Frontend running on port 3000
- [ ] Database created and schema loaded
- [ ] Can access registration page
- [ ] Can register as Agency
- [ ] OTP appears in backend console
- [ ] Can verify OTP
- [ ] Can set password
- [ ] Can login as Agency
- [ ] Can register as Job Seeker
- [ ] Job Seeker can select Agency
- [ ] Agency sees Job Seeker request
- [ ] Agency can accept request
- [ ] Chat button appears after acceptance
- [ ] Real-time chat works

---

## 🎓 Features Implemented

### ✅ Registration (15 marks)
- All input fields with validation
- File uploads (profile image, resume)
- Conditional fields for Job Seeker
- Email OTP verification
- Password setup

### ✅ Agency Dashboard (5 marks)
- List all job seekers
- View complete details

### ✅ Job Seeker Dashboard (5 marks)
- View selected agency
- See request status

### ✅ Request Management (5 marks)
- Accept/Decline functionality
- Status tracking

### ✅ Real-time Chat (20 marks)
- Socket.io integration
- Only after approval
- Message history
- Real-time updates

---

## 🛑 Stop Servers

To stop the servers, close the terminal windows or press `Ctrl+C` in each terminal.

---

## 📞 Need Help?

1. Check backend console for errors
2. Check browser console (F12) for frontend errors
3. Verify database is running
4. Ensure all dependencies are installed
5. Check file permissions for uploads folder

**Happy Testing! 🎉**
