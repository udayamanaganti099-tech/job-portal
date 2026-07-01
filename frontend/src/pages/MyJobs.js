import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getMyJobs, deleteJob, getJobApplications } from '../api';

const MyJobs = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [appCounts, setAppCounts] = useState({});

  useEffect(() => {
    getMyJobs()
      .then(async ({ data }) => {
        setJobs(data);
        const counts = {};
        await Promise.all(
          data.map(async (job) => {
            try {
              const { data: apps } = await getJobApplications(job._id);
              counts[job._id] = apps.length;
            } catch {
              counts[job._id] = 0;
            }
          })
        );
        setAppCounts(counts);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this job?')) return;
    try {
      await deleteJob(id);
      setJobs(jobs.filter((j) => j._id !== id));
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to delete job');
    }
  };

  if (loading) return <div className="spinner" />;

  return (
    <div style={{ padding: '0 0 80px' }}>
      <div className="container">
        <div className="page-header" style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between' }}>
          <div>
            <h1 className="page-title">My Job Postings</h1>
            <p className="page-subtitle">{jobs.length} job{jobs.length !== 1 ? 's' : ''} posted</p>
          </div>
          <Link to="/add-job">
            <button className="btn btn-primary">+ Post New Job</button>
          </Link>
        </div>

        {jobs.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">📋</div>
            <h3>No jobs posted yet</h3>
            <p>Start attracting talent by posting your first job</p>
            <Link to="/add-job">
              <button className="btn btn-primary" style={{ marginTop: 16 }}>Post a Job</button>
            </Link>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {jobs.map((job) => (
              <div key={job._id} className="card" style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
                <div style={{
                  width: 52, height: 52,
                  background: 'var(--accent-dim)',
                  border: '1px solid rgba(108,99,255,0.3)',
                  borderRadius: 12,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: '1.4rem',
                  color: 'var(--accent)', flexShrink: 0,
                }}>
                  {job.company.charAt(0).toUpperCase()}
                </div>

                <div style={{ flex: 1, minWidth: 0 }}>
                  <h3 style={{ fontWeight: 700, fontSize: '1.05rem', marginBottom: 4 }}>{job.title}</h3>
                  <div style={{ display: 'flex', gap: 12, color: 'var(--text-muted)', fontSize: '0.85rem', flexWrap: 'wrap' }}>
                    <span>{job.company}</span>
                    <span>📍 {job.location}</span>
                    <span className="tag tag-blue" style={{ fontSize: '0.78rem' }}>{job.jobType}</span>
                  </div>
                </div>

                <div style={{ textAlign: 'center', flexShrink: 0 }}>
                  <div style={{ fontFamily: 'Syne', fontWeight: 800, fontSize: '1.5rem', color: 'var(--green)' }}>
                    {appCounts[job._id] ?? '—'}
                  </div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-dim)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                    Applicants
                  </div>
                </div>

                <div style={{ display: 'flex', gap: 8, flexShrink: 0 }}>
                  <Link to={`/jobs/${job._id}/applicants`}>
                    <button className="btn btn-primary btn-sm">View Applicants</button>
                  </Link>
                  <button className="btn btn-danger btn-sm" onClick={() => handleDelete(job._id)}>
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default MyJobs;
