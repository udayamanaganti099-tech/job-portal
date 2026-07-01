import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createJob } from '../api';
import './AddJob.css';

const JOB_TYPES = ['Full-time', 'Part-time', 'Contract', 'Internship', 'Remote'];

const AddJob = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    title: '',
    company: '',
    location: '',
    salary: '',
    description: '',
    jobType: 'Full-time',
    skills: '',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const { data } = await createJob(form);
      navigate(`/jobs/${data._id}`);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create job. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="add-job-page">
      <div className="container">
        <div className="page-header">
          <h1 className="page-title">Post a Job</h1>
          <p className="page-subtitle">Find the perfect candidate for your role</p>
        </div>

        <div className="add-job-layout">
          <form className="add-job-form card" onSubmit={handleSubmit}>
            {error && <div className="alert alert-error">{error}</div>}

            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Job Title *</label>
                <input
                  className="form-input"
                  type="text"
                  name="title"
                  placeholder="e.g. Senior React Developer"
                  value={form.title}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label">Company *</label>
                <input
                  className="form-input"
                  type="text"
                  name="company"
                  placeholder="e.g. Acme Corp"
                  value={form.company}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Location *</label>
                <input
                  className="form-input"
                  type="text"
                  name="location"
                  placeholder="e.g. New York, NY or Remote"
                  value={form.location}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label">Salary</label>
                <input
                  className="form-input"
                  type="text"
                  name="salary"
                  placeholder="e.g. $80,000 - $120,000"
                  value={form.salary}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Job Type</label>
                <select
                  className="form-select"
                  name="jobType"
                  value={form.jobType}
                  onChange={handleChange}
                >
                  {JOB_TYPES.map((type) => (
                    <option key={type} value={type}>{type}</option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Required Skills</label>
                <input
                  className="form-input"
                  type="text"
                  name="skills"
                  placeholder="React, Node.js, MongoDB (comma separated)"
                  value={form.skills}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Job Description *</label>
              <textarea
                className="form-textarea"
                name="description"
                rows={8}
                placeholder="Describe the role, responsibilities, requirements, and what you offer..."
                value={form.description}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-actions">
              <button type="button" className="btn btn-outline" onClick={() => navigate('/jobs')}>
                Cancel
              </button>
              <button type="submit" className="btn btn-primary btn-lg" disabled={loading}>
                {loading ? 'Publishing...' : '🚀 Publish Job'}
              </button>
            </div>
          </form>

          {/* Tips sidebar */}
          <div className="add-job-tips">
            <div className="card tips-card">
              <h3 className="tips-title">✨ Tips for a great post</h3>
              <ul className="tips-list">
                <li>Be specific about the role and responsibilities</li>
                <li>Include salary range to attract more applicants</li>
                <li>List required and nice-to-have skills separately</li>
                <li>Mention company culture and benefits</li>
                <li>Specify remote/hybrid/on-site expectations</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddJob;
