import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { getJobById, applyForJob, checkApplication } from '../api';
import { useAuth } from '../context/AuthContext';
import './JobDetail.css';

const JobDetail = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [applied, setApplied] = useState(false);
  const [applying, setApplying] = useState(false);
  const [coverLetter, setCoverLetter] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      try {
        const { data } = await getJobById(id);
        setJob(data);

        if (user && user.role === 'jobseeker') {
          const { data: appData } = await checkApplication(id);
          setApplied(appData.applied);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [id, user]);

  const handleApply = async (e) => {
    e.preventDefault();
    if (!user) return navigate('/login');
    setApplying(true);
    setError('');
    try {
      await applyForJob(id, { coverLetter });
      setApplied(true);
      setShowForm(false);
      setMessage('🎉 Application submitted successfully!');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to apply');
    } finally {
      setApplying(false);
    }
  };

  if (loading) return <div className="spinner" style={{ marginTop: 80 }} />;
  if (!job) return (
    <div className="container" style={{ padding: '80px 24px', textAlign: 'center' }}>
      <h2>Job not found</h2>
      <Link to="/jobs"><button className="btn btn-primary" style={{ marginTop: 16 }}>Browse Jobs</button></Link>
    </div>
  );

  return (
    <div className="job-detail-page">
      <div className="container">
        <div className="back-link">
          <Link to="/jobs">← Back to Jobs</Link>
        </div>

        <div className="job-detail-layout">
          {/* Main Content */}
          <div className="job-detail-main">
            <div className="job-detail-header card">
              <div className="job-detail-company-row">
                <div className="job-detail-logo">
                  {job.company.charAt(0).toUpperCase()}
                </div>
                <div>
                  <p className="job-detail-company">{job.company}</p>
                  <div className="job-detail-tags">
                    <span className="tag tag-blue">{job.jobType}</span>
                    <span className="tag tag-gray">📍 {job.location}</span>
                    {job.salary && job.salary !== 'Not disclosed' && (
                      <span className="tag tag-green">💰 {job.salary}</span>
                    )}
                  </div>
                </div>
              </div>
              <h1 className="job-detail-title">{job.title}</h1>
              <p className="job-detail-posted">
                Posted by {job.postedBy?.name} · {new Date(job.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
              </p>
            </div>

            <div className="card" style={{ marginTop: 20 }}>
              <h2 className="section-heading">Job Description</h2>
              <div className="job-description">
                {job.description.split('\n').map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>

              {job.skills && job.skills.length > 0 && (
                <>
                  <hr className="divider" />
                  <h2 className="section-heading">Required Skills</h2>
                  <div className="skills-list">
                    {job.skills.map((skill) => (
                      <span key={skill} className="tag tag-blue skill-tag">{skill}</span>
                    ))}
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Sidebar */}
          <div className="job-detail-sidebar">
            <div className="card apply-card">
              {message && <div className="alert alert-success">{message}</div>}
              {error && <div className="alert alert-error">{error}</div>}

              {!user ? (
                <>
                  <p className="apply-prompt">Sign in to apply for this job</p>
                  <Link to="/login">
                    <button className="btn btn-primary btn-full btn-lg">Login to Apply</button>
                  </Link>
                  <Link to="/signup">
                    <button className="btn btn-outline btn-full" style={{ marginTop: 10 }}>
                      Create Account
                    </button>
                  </Link>
                </>
              ) : user.role === 'recruiter' ? (
                <p className="apply-prompt" style={{ textAlign: 'center', color: 'var(--text-muted)' }}>
                  Recruiters cannot apply for jobs
                </p>
              ) : applied ? (
                <div style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: '2rem', marginBottom: 12 }}>✅</div>
                  <p style={{ fontWeight: 600 }}>Application Submitted</p>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: 4 }}>
                    The recruiter will review your application
                  </p>
                </div>
              ) : showForm ? (
                <form onSubmit={handleApply}>
                  <h3 style={{ marginBottom: 16, fontWeight: 700 }}>Apply for this job</h3>
                  <div className="form-group">
                    <label className="form-label">Cover Letter (Optional)</label>
                    <textarea
                      className="form-textarea"
                      rows={5}
                      placeholder="Tell the recruiter why you're a great fit..."
                      value={coverLetter}
                      onChange={(e) => setCoverLetter(e.target.value)}
                    />
                  </div>
                  <button type="submit" className="btn btn-green btn-full" disabled={applying}>
                    {applying ? 'Submitting...' : 'Submit Application'}
                  </button>
                  <button type="button" className="btn btn-outline btn-full" style={{ marginTop: 10 }} onClick={() => setShowForm(false)}>
                    Cancel
                  </button>
                </form>
              ) : (
                <>
                  <h3 style={{ marginBottom: 8, fontWeight: 700 }}>Interested in this role?</h3>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: 20 }}>
                    Apply now and take the next step in your career
                  </p>
                  <button className="btn btn-green btn-full btn-lg" onClick={() => setShowForm(true)}>
                    Apply Now
                  </button>
                </>
              )}
            </div>

            <div className="card" style={{ marginTop: 16 }}>
              <h3 style={{ fontWeight: 700, marginBottom: 16 }}>Job Overview</h3>
              <div className="overview-list">
                <div className="overview-item">
                  <span className="overview-icon">🏢</span>
                  <div>
                    <span className="overview-label">Company</span>
                    <span className="overview-value">{job.company}</span>
                  </div>
                </div>
                <div className="overview-item">
                  <span className="overview-icon">📍</span>
                  <div>
                    <span className="overview-label">Location</span>
                    <span className="overview-value">{job.location}</span>
                  </div>
                </div>
                <div className="overview-item">
                  <span className="overview-icon">⏰</span>
                  <div>
                    <span className="overview-label">Job Type</span>
                    <span className="overview-value">{job.jobType}</span>
                  </div>
                </div>
                <div className="overview-item">
                  <span className="overview-icon">💰</span>
                  <div>
                    <span className="overview-label">Salary</span>
                    <span className="overview-value">{job.salary || 'Not disclosed'}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default JobDetail;
