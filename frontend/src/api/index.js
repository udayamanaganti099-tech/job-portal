import axios from 'axios';

const API = axios.create({ baseURL: '/api' });

API.interceptors.request.use((req) => {
  const user = localStorage.getItem('user');
  if (user) {
    const { token } = JSON.parse(user);
    req.headers.Authorization = `Bearer ${token}`;
  }
  return req;
});

// Auth
export const signupUser = (data) => API.post('/auth/signup', data);
export const loginUser = (data) => API.post('/auth/login', data);

// Jobs
export const getJobs = (params) => API.get('/jobs', { params });
export const getJobById = (id) => API.get(`/jobs/${id}`);
export const createJob = (data) => API.post('/jobs', data);
export const getMyJobs = () => API.get('/jobs/my-jobs');
export const deleteJob = (id) => API.delete(`/jobs/${id}`);

// Applications
export const applyForJob = (jobId, data) => API.post(`/applications/${jobId}`, data);
export const getMyApplications = () => API.get('/applications/my-applications');
export const checkApplication = (jobId) => API.get(`/applications/check/${jobId}`);
export const getJobApplications = (jobId) => API.get(`/applications/job/${jobId}`);
