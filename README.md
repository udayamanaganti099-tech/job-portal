# 💼 work.find — Full-Stack Job Portal

A complete job portal web application built with the MERN stack (MongoDB, Express.js, React.js, Node.js).

---

## 📁 Project Structure

```
job-portal/
├── backend/
│   ├── config/
│   │   └── db.js               # MongoDB connection
│   ├── controllers/
│   │   ├── authController.js   # Signup, Login, GetMe
│   │   ├── jobController.js    # CRUD for jobs
│   │   └── applicationController.js  # Job applications
│   ├── middleware/
│   │   └── authMiddleware.js   # JWT protect + role guard
│   ├── models/
│   │   ├── User.js             # User schema (name, email, password, role)
│   │   ├── Job.js              # Job schema
│   │   └── Application.js      # Application schema
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── jobRoutes.js
│   │   └── applicationRoutes.js
│   ├── .env                    # Environment variables
│   ├── server.js               # Express app entry point
│   └── package.json
│
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── api/
│   │   │   └── index.js        # Axios API calls
│   │   ├── components/
│   │   │   ├── Navbar.js
│   │   │   ├── JobCard.js
│   │   │   └── ProtectedRoute.js
│   │   ├── context/
│   │   │   └── AuthContext.js  # Global auth state
│   │   ├── pages/
│   │   │   ├── Home.js         # Landing page
│   │   │   ├── Login.js        # Login form
│   │   │   ├── Signup.js       # Signup with role selection
│   │   │   ├── Jobs.js         # Job listings with filters
│   │   │   ├── JobDetail.js    # Job detail + apply
│   │   │   ├── AddJob.js       # Post a job (recruiter)
│   │   │   ├── MyJobs.js       # Recruiter's posted jobs
│   │   │   └── MyApplications.js # Jobseeker's applications
│   │   ├── App.js              # Routes
│   │   ├── index.js            # React entry point
│   │   └── index.css           # Global styles
│   └── package.json
│
├── package.json                # Root (concurrent dev scripts)
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** v16+ — https://nodejs.org
- **MongoDB** (local or Atlas) — https://www.mongodb.com
- **npm** v8+

---

### 1. Clone / Download the project

```bash
cd job-portal
```

---

### 2. Configure Environment Variables

Edit `backend/.env`:

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/jobportal
JWT_SECRET=your_super_secret_jwt_key_change_this
NODE_ENV=development
```

> **Using MongoDB Atlas?** Replace `MONGO_URI` with your Atlas connection string:
> `mongodb+srv://<user>:<password>@cluster.mongodb.net/jobportal`

---

### 3. Install Dependencies

```bash
# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install
```

---

### 4. Run the Application

**Option A — Run separately (2 terminals):**

```bash
# Terminal 1: Start backend
cd backend
npm run dev

# Terminal 2: Start frontend
cd frontend
npm start
```

**Option B — Run concurrently from root:**

```bash
# From project root
npm install        # installs concurrently
npm run dev        # starts both
```

---

### 5. Open in Browser

| Service  | URL                          |
|----------|------------------------------|
| Frontend | http://localhost:3000         |
| Backend  | http://localhost:5000/api     |
| Health   | http://localhost:5000/api/health |

---

## 🔑 API Endpoints

### Auth
| Method | Route             | Access  | Description        |
|--------|-------------------|---------|--------------------|
| POST   | /api/auth/signup  | Public  | Register user      |
| POST   | /api/auth/login   | Public  | Login user         |
| GET    | /api/auth/me      | Private | Get current user   |

### Jobs
| Method | Route              | Access            | Description          |
|--------|--------------------|-------------------|----------------------|
| GET    | /api/jobs          | Public            | Get all jobs         |
| GET    | /api/jobs/:id      | Public            | Get job by ID        |
| POST   | /api/jobs          | Private/Recruiter | Create job           |
| GET    | /api/jobs/my-jobs  | Private/Recruiter | Get recruiter's jobs |
| DELETE | /api/jobs/:id      | Private/Recruiter | Delete job           |

### Applications
| Method | Route                          | Access           | Description               |
|--------|--------------------------------|------------------|---------------------------|
| POST   | /api/applications/:jobId       | Private/Jobseeker| Apply for job             |
| GET    | /api/applications/my-applications | Private       | Get my applications       |
| GET    | /api/applications/job/:jobId   | Private/Recruiter| Get applicants for job    |
| GET    | /api/applications/check/:jobId | Private          | Check if applied          |

---

## 👥 User Roles

### 🧑‍💼 Job Seeker
- Browse and search all jobs
- View job details
- Apply with optional cover letter
- Track application status

### 🏢 Recruiter
- Post new job listings
- View all posted jobs with applicant counts
- Delete own job postings
- View applicants per job

---

## 🛠️ Tech Stack

| Layer     | Technology                        |
|-----------|-----------------------------------|
| Frontend  | React.js 18, React Router v6      |
| Styling   | Custom CSS (dark theme)           |
| HTTP      | Axios                             |
| Backend   | Node.js, Express.js               |
| Database  | MongoDB with Mongoose             |
| Auth      | JWT (jsonwebtoken) + bcryptjs     |

---

## 🔒 Security Features

- Passwords hashed with bcrypt (10 salt rounds)
- JWT authentication with 7-day expiry
- Role-based access control (jobseeker / recruiter)
- Protected API routes with middleware
- Duplicate application prevention

---

## 📝 Notes

- The frontend proxies API calls to `http://localhost:5000` (configured in `frontend/package.json`)
- JWT token is stored in `localStorage` and sent as `Bearer` header
- MongoDB must be running before starting the backend
