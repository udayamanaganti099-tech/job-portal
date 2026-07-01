import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getMyApplications } from '../api';

const statusConfig = {
  pending: { label: 'Pending Review', cls: 'tag-gray', icon: '⏳' },
  reviewed: { label: 'Reviewed', cls: 'tag-blue', icon: '👀' },
  shortlisted: { label: 'Shortlisted', cls: 'tag-green', icon: '⭐' },
  rejected: { label: 'Not Selected', cls: 'tag-red', icon: '❌' },
};

const MyApplications = () => {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getMyApplications()
      .then(({ data }) => setApplications(data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="spinner" />;

  return (
    <div style={{ paddingBottom: 80 }}>
      <div className="container">
        <div className="page-header">
          <h1 className="page-title">My Applications</h1>
          <p className="page-subtitle">
            {applications.length} application{applications.length !== 1 ? 's' : ''} submitted
          </p>
        </div>

        {applications.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">📄</div>
            <h3>No applications yet</h3>
            <p>Start applying to jobs that match your skills</p>
            <Link to="/jobs">
              <button className="btn btn-primary" style={{ marginTop: 16 }}>Browse Jobs</button>
            </Link>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {applications.map((app) => {
              const status = statusConfig[app.status] || statusConfig.pending;
              return (
                <div key={app._id} className="card" style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
                  <div style={{
                    width: 52, height: 52,
                    background: 'var(--accent-dim)',
                    border: '1px solid rgba(108,99,255,0.3)',
                    borderRadius: 12,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontFamily: 'Syne', fontWeight: 800, fontSize: '1.4rem',
                    color: 'var(--accent)', flexShrink: 0,
                  }}>
                    {app.jobId?.company?.charAt(0).toUpperCase() || '?'}
                  </div>

                  <div style={{ flex: 1, minWidth: 0 }}>
                    <h3 style={{ fontWeight: 700, fontSize: '1.05rem', marginBottom: 4 }}>
                      {app.jobId?.title || 'Job Removed'}
                    </h3>
                    <div style={{ display: 'flex', gap: 12, color: 'var(--text-muted)', fontSize: '0.85rem', flexWrap: 'wrap' }}>
                      {app.jobId?.company && <span>{app.jobId.company}</span>}
                      {app.jobId?.location && <span>📍 {app.jobId.location}</span>}
                      <span>Applied {new Date(app.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                    </div>
                  </div>

                  <div style={{ flexShrink: 0, display: 'flex', alignItems: 'center', gap: 12 }}>
                    <span className={`tag ${status.cls}`}>
                      {status.icon} {status.label}
                    </span>
                    {app.jobId?._id && (
                      <Link to={`/jobs/${app.jobId._id}`}>
                        <button className="btn btn-outline btn-sm">View Job</button>
                      </Link>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default MyApplications;
