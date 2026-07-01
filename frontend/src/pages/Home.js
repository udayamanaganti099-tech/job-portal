import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { getJobs } from '../api';
import JobCard from '../components/JobCard';
import { useAuth } from '../context/AuthContext';
import './Home.css';

const stats = [
  { value: '10K+', label: 'Active Jobs' },
  { value: '5K+', label: 'Companies' },
  { value: '50K+', label: 'Job Seekers' },
];

const Home = () => {
  const [featuredJobs, setFeaturedJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    getJobs()
      .then((res) => setFeaturedJobs(res.data.slice(0, 6)))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    navigate(`/jobs?search=${searchTerm}`);
  };

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-bg">
          <div className="hero-orb hero-orb-1" />
          <div className="hero-orb hero-orb-2" />
          <div className="hero-grid" />
        </div>
        <div className="container hero-content">
          <div className="hero-badge">🚀 Find your next opportunity</div>
          <h1 className="hero-title">
            Where Talent Meets
            <span className="hero-title-accent"> Opportunity</span>
          </h1>
          <p className="hero-subtitle">
            Discover thousands of job opportunities from top companies worldwide.
            Your dream job is just a search away.
          </p>

          <form className="hero-search" onSubmit={handleSearch}>
            <input
              className="hero-search-input"
              type="text"
              placeholder="Job title, company, or keyword..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <button type="submit" className="btn btn-primary btn-lg">
              Search Jobs
            </button>
          </form>

          <div className="hero-stats">
            {stats.map((stat) => (
              <div key={stat.label} className="hero-stat">
                <span className="hero-stat-value">{stat.value}</span>
                <span className="hero-stat-label">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Jobs */}
      <section className="featured-section">
        <div className="container">
          <div className="section-header">
            <div>
              <h2 className="section-title">Latest Opportunities</h2>
              <p className="section-subtitle">Fresh job postings from top companies</p>
            </div>
            <Link to="/jobs">
              <button className="btn btn-outline">View All Jobs →</button>
            </Link>
          </div>

          {loading ? (
            <div className="spinner" />
          ) : featuredJobs.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">💼</div>
              <h3>No jobs posted yet</h3>
              <p>Be the first to post a job opportunity!</p>
              {user?.role === 'recruiter' && (
                <Link to="/add-job">
                  <button className="btn btn-primary" style={{ marginTop: 16 }}>
                    Post a Job
                  </button>
                </Link>
              )}
            </div>
          ) : (
            <div className="jobs-grid">
              {featuredJobs.map((job) => (
                <JobCard key={job._id} job={job} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      {!user && (
        <section className="cta-section">
          <div className="container">
            <div className="cta-card">
              <div className="cta-content">
                <h2>Ready to get started?</h2>
                <p>Join thousands of job seekers and recruiters on work.find</p>
              </div>
              <div className="cta-buttons">
                <Link to="/signup">
                  <button className="btn btn-primary btn-lg">Join as Job Seeker</button>
                </Link>
                <Link to="/signup">
                  <button className="btn btn-outline btn-lg">Post Jobs as Recruiter</button>
                </Link>
              </div>
            </div>
          </div>
        </section>
      )}
    </div>
  );
};

export default Home;
