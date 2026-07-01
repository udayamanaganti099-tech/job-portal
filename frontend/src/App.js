import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';
import Home from './pages/Home';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Jobs from './pages/Jobs';
import JobDetail from './pages/JobDetail';
import AddJob from './pages/AddJob';
import MyJobs from './pages/MyJobs';
import MyApplications from './pages/MyApplications';
import JobApplicants from './pages/JobApplicants';

function App() {
  return (
    <AuthProvider>
      <Router>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/jobs" element={<Jobs />} />
          <Route path="/jobs/:id" element={<JobDetail />} />
          <Route
            path="/add-job"
            element={
              <ProtectedRoute role="recruiter">
                <AddJob />
              </ProtectedRoute>
            }
          />
          <Route
            path="/my-jobs"
            element={
              <ProtectedRoute role="recruiter">
                <MyJobs />
              </ProtectedRoute>
            }
          />
          <Route
            path="/jobs/:id/applicants"
            element={
              <ProtectedRoute role="recruiter">
                <JobApplicants />
              </ProtectedRoute>
            }
          />
          <Route
            path="/my-applications"
            element={
              <ProtectedRoute role="jobseeker">
                <MyApplications />
              </ProtectedRoute>
            }
          />
          <Route path="*" element={
            <div className="container" style={{ padding: '100px 24px', textAlign: 'center' }}>
              <h1 style={{ fontSize: '6rem', fontWeight: 800, color: 'var(--accent)', marginBottom: 16 }}>404</h1>
              <p style={{ color: 'var(--text-muted)', marginBottom: 24 }}>Page not found</p>
              <a href="/"><button className="btn btn-primary">Go Home</button></a>
            </div>
          } />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
