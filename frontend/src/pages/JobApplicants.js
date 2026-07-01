import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getJobApplications, getJobById } from '../api';
import './JobDetail.css';

const JobApplicants = () => {
  const { id } = useParams();
  const [job, setJob] = useState(null);
  const [applicants, setApplicants] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [{ data: jobData }, { data: appData }] = await Promise.all([
          getJobById(id),
          getJobApplications(id)
        ]);
        setJob(jobData);
        setApplicants(appData);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [id]);

  if (loading) return <div className="spinner" />;

  return (
    <div style={{ padding: '0 0 80px' }}>
      <div className="container">
        <div className="back-link" style={{ marginBottom: 20 }}>
          <Link to="/my-jobs">← Back to My Jobs</Link>
        </div>

        <div className="page-header">
          <h1 className="page-title">Applicants for {job?.title}</h1>
          <p className="page-subtitle">{applicants.length} total applications</p>
        </div>

        {applicants.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">👥</div>
            <h3>No applicants yet</h3>
            <p>Once users apply, their details will appear here</p>
          </div>
        ) : (
          <div style={{ display: 'grid', gap: 20 }}>
            {applicants.map((app) => (
              <div key={app._id} className="card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 }}>
                  <div>
                    <h3 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: 4 }}>{app.userId.name}</h3>
                    <p style={{ color: 'var(--accent)', fontWeight: 500, fontSize: '0.9rem' }}>{app.userId.email}</p>
                  </div>
                  <span className={`tag tag-${app.status === 'pending' ? 'blue' : 'green'}`} style={{ textTransform: 'capitalize' }}>
                    {app.status}
                  </span>
                </div>

                <div style={{ background: 'var(--bg-lighter)', padding: 16, borderRadius: 12, border: '1px solid var(--border)' }}>
                  <h4 style={{ fontSize: '0.85rem', color: 'var(--text-dim)', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: 8 }}>
                    Cover Letter
                  </h4>
                  <p style={{ fontSize: '0.95rem', lineHeight: '1.6', color: 'var(--text-muted)' }}>
                    {app.coverLetter || 'No cover letter provided.'}
                  </p>
                </div>

                <div style={{ marginTop: 16, display: 'flex', gap: 12, fontSize: '0.8rem', color: 'var(--text-dim)' }}>
                  <span>Applied on: {new Date(app.createdAt).toLocaleDateString()}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default JobApplicants;
