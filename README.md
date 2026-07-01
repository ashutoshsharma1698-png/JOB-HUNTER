# 🚀  - Online Job Portal

A full-stack industrial-grade Job Portal built with React.js, Node.js, MongoDB, and more.

---

## 📦 Tech Stack

**Frontend:** React.js, Vite, Tailwind CSS, Redux Toolkit, React Router, Axios, React Hook Form, Zod  
**Backend:** Node.js, Express.js, MongoDB, Mongoose, JWT, bcrypt  
**Cloud:** Cloudinary (file uploads), Nodemailer (emails), MongoDB Atlas (database)

---

## ⚡ QUICK SETUP & RUN GUIDE

### Prerequisites
Make sure these are installed on your computer:
- **Node.js** v18+ → https://nodejs.org
- **MongoDB** (local) or **MongoDB Atlas** account (free) → https://mongodb.com/atlas
- **Git** (optional)

---

### STEP 1 — Clone / Extract the Project

```bash
# If you have the ZIP, extract it to a folder called 
# Then open a terminal in that folder
```

---

### STEP 2 — Set Up the Backend

```bash
# Go into the backend folder
cd backend

# Install all dependencies
npm install

# Copy the .env.example to .env
cp .env.example .env
```

Now **open the `.env` file** and fill in your values:

```env
PORT=5000
MONGO_URI=mongodb+srv://YOUR_USERNAME:YOUR_PASSWORD@cluster0.xxxxx.mongodb.net/

JWT_SECRET=myS3cr3tK3y_ChangeThis_InProduction
JWT_EXPIRE=7d

CLIENT_URL=http://localhost:5173

# Cloudinary — get free account at cloudinary.com
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

# Gmail SMTP — use App Password (not regular password)
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your_gmail@gmail.com
EMAIL_PASS=your_16_char_app_password
EMAIL_FROM= <noreply@.com>

NODE_ENV=development
```

> **MongoDB Atlas free setup:**
> 1. Go to https://cloud.mongodb.com → Create free account
> 2. Create a cluster → Click "Connect" → "Connect your application"
> 3. Copy the connection string and replace `YOUR_USERNAME` and `YOUR_PASSWORD`

> **Cloudinary free setup:**
> 1. Go to https://cloudinary.com → Create free account
> 2. Go to Dashboard → Copy Cloud name, API Key, API Secret

> **Gmail App Password setup:**
> 1. Go to Google Account → Security → 2-Step Verification → App Passwords
> 2. Create one for "Mail" and copy the 16-character password

---

### STEP 3 — Set Up the Frontend

```bash
# Go back to root, then into frontend
cd ../frontend

# Install all dependencies
npm install

# Copy the .env example
cp .env.example .env
```

The frontend `.env` should look like:
```env
VITE_API_URL=http://localhost:5000/api
```

---

### STEP 4 — Seed Demo Users (Optional but Recommended)

```bash
# From the backend folder
cd ../backend

# Run the seed script to create demo accounts
node utils/seed.js
```

This creates:
- **Admin:** admin@demo.com / demo123
- **Recruiter:** recruiter@demo.com / demo123
- **Job Seeker:** jobseeker@demo.com / demo123

---

### STEP 5 — Run the Project

Open **two separate terminal windows:**

**Terminal 1 — Backend:**
```bash
cd backend
npm run dev
# Server starts at: http://localhost:5000
# You should see: ✅ MongoDB Connected + 🚀 Server running on port 5000
```

**Terminal 2 — Frontend:**
```bash
cd frontend
npm run dev
# App starts at: http://localhost:5173
```

**Open your browser:** http://localhost:5173 🎉

---

## 🔑 Demo Login Credentials

| Role | Email | Password |
|------|-------|----------|
| Job Seeker | jobseeker@demo.com | demo123 |
| Recruiter | recruiter@demo.com / demo123 |
| Admin | admin@demo.com | demo123 |

---

## 📁 Project Structure

```
/
├── backend/
│   ├── controllers/       # Route logic
│   ├── models/            # MongoDB schemas
│   ├── routes/            # Express routes
│   ├── middleware/        # Auth, error handling
│   ├── config/            # Cloudinary config
│   ├── utils/             # JWT, email, seed
│   ├── server.js          # Entry point
│   └── .env               # Environment variables
│
└── frontend/
    ├── src/
    │   ├── components/    # Reusable components
    │   ├── pages/         # All page components
    │   ├── layouts/       # Layout wrappers
    │   ├── redux/         # State management
    │   ├── services/      # Axios API service
    │   └── App.jsx        # Routes
    └── .env               # Frontend env
```

---

## 🌐 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/auth/register | Register user |
| POST | /api/auth/login | Login |
| GET | /api/jobs | Get all jobs |
| POST | /api/jobs | Create job (Recruiter) |
| POST | /api/applications | Apply for job |
| GET | /api/admin/dashboard | Admin stats |

---

## 🚀 Deployment

### Frontend → Vercel
```bash
cd frontend
npm run build
# Deploy the dist/ folder to Vercel
# Or connect your GitHub repo to vercel.com
```

### Backend → Render
1. Push backend to GitHub
2. Go to render.com → New Web Service
3. Connect repo → Set build command: `npm install`
4. Start command: `npm start`
5. Add all `.env` variables in Render's Environment settings

### Database → MongoDB Atlas
- Already set up in STEP 2
- Make sure to whitelist `0.0.0.0/0` in Network Access for production

---

## ❓ Troubleshooting

**MongoDB connection error:**
- Check your MONGO_URI in .env
- Make sure your IP is whitelisted in Atlas Network Access

**Cloudinary upload fails:**
- Verify your API credentials in .env
- Free plan supports up to 25GB storage

**Email not sending:**
- Make sure 2-Step Verification is ON in Google
- Use App Password, not your regular Gmail password

**Port already in use:**
```bash
# Kill process on port 5000
npx kill-port 5000
```

---

## 👨‍💻 User Roles & Features

### 🙋 Job Seeker
- Register, login, update profile
- Upload resume & profile photo
- Search & filter jobs
- Apply for jobs with cover letter
- Save jobs for later
- Track application status
- Receive email notifications

### 🏢 Recruiter
- Register, create company profile
- Post, edit, delete job listings
- View all applicants per job
- Update applicant status (shortlist, interview, hire, reject)
- Download applicant resumes
- View analytics on job posts

### 🛡️ Admin
- View all users (job seekers + recruiters)
- Activate / deactivate user accounts
- Delete spam users
- View & delete all jobs
- Platform-wide analytics dashboard

---

Built with ❤️ —  Job Portal
