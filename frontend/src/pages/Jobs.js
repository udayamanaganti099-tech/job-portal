import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { getJobs } from '../api';
import JobCard from '../components/JobCard';
import './Jobs.css';

const JOB_TYPES = ['', 'Full-time', 'Part-time', 'Contract', 'Internship', 'Remote'];

const Jobs = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchParams, setSearchParams] = useSearchParams();

  const [filters, setFilters] = useState({
    search: searchParams.get('search') || '',
    location: '',
    jobType: '',
  });

  const fetchJobs = async (params) => {
    setLoading(true);
    try {
      const { data } = await getJobs(params);
      setJobs(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchJobs({ search: filters.search, location: filters.location, jobType: filters.jobType });
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    const params = {};
    if (filters.search) params.search = filters.search;
    if (filters.location) params.location = filters.location;
    if (filters.jobType) params.jobType = filters.jobType;
    setSearchParams(params);
    fetchJobs(params);
  };

  const handleClear = () => {
    setFilters({ search: '', location: '', jobType: '' });
    setSearchParams({});
    fetchJobs({});
  };

  return (
    <div className="jobs-page">
      <div className="container">
        <div className="page-header">
          <h1 className="page-title">Browse Jobs</h1>
          <p className="page-subtitle">
            {jobs.length > 0 ? `${jobs.length} opportunities found` : 'Find your next role'}
          </p>
        </div>

        {/* Filters */}
        <form className="filters-bar" onSubmit={handleSearch}>
          <input
            className="form-input filter-input"
            type="text"
            placeholder="Search jobs, companies..."
            value={filters.search}
            onChange={(e) => setFilters({ ...filters, search: e.target.value })}
          />
          <input
            className="form-input filter-input"
            type="text"
            placeholder="Location"
            value={filters.location}
            onChange={(e) => setFilters({ ...filters, location: e.target.value })}
          />
          <select
            className="form-select filter-select"
            value={filters.jobType}
            onChange={(e) => setFilters({ ...filters, jobType: e.target.value })}
          >
            {JOB_TYPES.map((type) => (
              <option key={type} value={type}>{type || 'All Types'}</option>
            ))}
          </select>
          <button type="submit" className="btn btn-primary">Search</button>
          {(filters.search || filters.location || filters.jobType) && (
            <button type="button" className="btn btn-outline" onClick={handleClear}>
              Clear
            </button>
          )}
        </form>

        {/* Results */}
        {loading ? (
          <div className="spinner" />
        ) : jobs.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">🔍</div>
            <h3>No jobs found</h3>
            <p>Try adjusting your search filters</p>
            <button className="btn btn-outline" onClick={handleClear} style={{ marginTop: 16 }}>
              Clear Filters
            </button>
          </div>
        ) : (
          <div className="jobs-grid" style={{ paddingBottom: 60 }}>
            {jobs.map((job) => (
              <JobCard key={job._id} job={job} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Jobs;
