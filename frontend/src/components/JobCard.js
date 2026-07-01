import React from 'react';
import { Link } from 'react-router-dom';

const typeColors = {
  'Full-time': 'tag-green',
  'Part-time': 'tag-blue',
  'Contract': 'tag-gray',
  'Internship': 'tag-blue',
  'Remote': 'tag-green',
};

const JobCard = ({ job }) => {
  const timeAgo = (date) => {
    const diff = Date.now() - new Date(date);
    const days = Math.floor(diff / 86400000);
    if (days === 0) return 'Today';
    if (days === 1) return '1 day ago';
    if (days < 30) return `${days} days ago`;
    return new Date(date).toLocaleDateString();
  };

  return (
    <div className="job-card card">
      <div className="job-card-header">
        <div className="job-company-logo">
          {job.company.charAt(0).toUpperCase()}
        </div>
        <div className="job-card-meta">
          <span className="job-company">{job.company}</span>
          <span className="job-posted">{timeAgo(job.createdAt)}</span>
        </div>
      </div>

      <h3 className="job-title">{job.title}</h3>

      <div className="job-details">
        <span className="job-location">📍 {job.location}</span>
        {job.salary && job.salary !== 'Not disclosed' && (
          <span className="job-salary">💰 {job.salary}</span>
        )}
      </div>

      <div className="job-card-footer">
        <span className={`tag ${typeColors[job.jobType] || 'tag-gray'}`}>
          {job.jobType}
        </span>
        <Link to={`/jobs/${job._id}`}>
          <button className="btn btn-outline btn-sm">View Details →</button>
        </Link>
      </div>
    </div>
  );
};

export default JobCard;
