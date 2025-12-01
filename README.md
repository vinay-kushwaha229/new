# Job Seeker Platform

A full-stack web application for job seekers and agencies to connect and communicate.

## Tech Stack
- **Frontend**: ReactJS
- **Backend**: Node.js with Express
- **Database**: PostgreSQL
- **Real-time Chat**: Socket.io

## Features

### 1. User Registration (15 marks)
- First name and last name input
- Email validation
- Phone number (numbers only)
- Gender selection (radio buttons)
- User type selection (Job Seeker/Agency)
- Hobbies selection (Sports, Dance, Reading, Singing)
- Profile image upload (PNG/JPEG only)
- Resume upload for job seekers (PDF/DOCX only)
- Agency selection for job seekers
- Email OTP verification
- Password setup after verification

### 2. Agency Dashboard (5 marks)
- View all job seekers who selected the agency
- Display job seeker details and resume

### 3. Job Seeker Dashboard (5 marks)
- View selected agency details
- Check request status

### 4. Request Management (5 marks)
- Agencies can accept or decline job seeker requests

### 5. Real-time Chat (20 marks)
- Chat available only after request approval
- Real-time messaging using Socket.io
- Chat history persistence

## Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- PostgreSQL (v12 or higher)
- npm or yarn

### Database Setup

1. Create PostgreSQL database:
```sql
CREATE DATABASE job_seeker_db;
```

2. Run the schema:
```bash
psql -U postgres -d job_seeker_db -f database/schema.sql
```

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file (copy from `.env.example`):
```bash
cp .env.example .env
```

4. Update `.env` with your credentials:
```
PORT=5000
DB_HOST=localhost
DB_PORT=5432
DB_NAME=job_seeker_db
DB_USER=postgres
DB_PASSWORD=your_password

JWT_SECRET=your_jwt_secret_key_here
JWT_EXPIRE=7d

EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your_email@gmail.com
EMAIL_PASSWORD=your_app_password
```

5. Start the server:
```bash
npm start
```

For development with auto-reload:
```bash
npm run dev
```

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

The application will open at `http://localhost:3000`

## Project Structure

```
job-seeker-platform/
├── backend/
│   ├── config/
│   │   ├── database.js
│   │   └── email.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── userController.js
│   │   └── chatController.js
│   ├── middleware/
│   │   ├── auth.js
│   │   └── upload.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── userRoutes.js
│   │   └── chatRoutes.js
│   ├── uploads/
│   ├── .env.example
│   ├── package.json
│   └── server.js
├── frontend/
│   ├── public/
│   │   └── index.html
│   └── src/
│       ├── pages/
│       │   ├── Register.js
│       │   ├── VerifyOTP.js
│       │   ├── SetPassword.js
│       │   ├── Login.js
│       │   ├── Dashboard.js
│       │   └── Chat.js
│       ├── services/
│       │   └── api.js
│       ├── App.js
│       ├── App.css
│       └── index.js
└── database/
    └── schema.sql
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/verify-otp` - Verify OTP
- `POST /api/auth/set-password` - Set password
- `POST /api/auth/login` - Login

### Users
- `GET /api/users/agencies` - Get all agencies
- `GET /api/users/job-seekers` - Get job seekers for agency (protected)
- `GET /api/users/my-agency` - Get agency for job seeker (protected)
- `POST /api/users/update-request-status` - Update request status (protected)

### Chat
- `POST /api/chat/send` - Send message (protected)
- `GET /api/chat/history/:userId` - Get chat history (protected)
- `GET /api/chat/list` - Get chat list (protected)

## Usage Flow

1. **Registration**:
   - User fills registration form
   - Uploads profile image (and resume if job seeker)
   - Job seeker selects an agency
   - Receives OTP via email

2. **Verification**:
   - User enters OTP
   - Sets password
   - Registration complete

3. **Login**:
   - User logs in with email and password

4. **Agency Dashboard**:
   - Views all job seekers who selected them
   - Can accept or decline requests
   - Can chat with accepted job seekers

5. **Job Seeker Dashboard**:
   - Views selected agency details
   - Sees request status
   - Can chat with agency if accepted

6. **Chat**:
   - Real-time messaging
   - Available only after request approval
   - Message history preserved

## Email Configuration

For Gmail:
1. Enable 2-factor authentication
2. Generate app password
3. Use app password in `.env` file

## Notes

- File uploads are stored in `backend/uploads/`
- Maximum file size: 5MB
- Supported image formats: PNG, JPEG
- Supported resume formats: PDF, DOCX
- OTP expires in 10 minutes
- JWT token expires in 7 days

## Troubleshooting

1. **Database connection error**: Check PostgreSQL is running and credentials are correct
2. **Email not sending**: Verify email configuration and app password
3. **File upload error**: Ensure uploads directory exists and has write permissions
4. **Socket connection error**: Check backend server is running on correct port

## License

This project is for educational purposes.
