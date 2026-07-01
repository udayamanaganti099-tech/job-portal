const express = require('express');
const router = express.Router();
const { applyForJob, getMyApplications, getJobApplications, checkApplication } = require('../controllers/applicationController');
const { protect } = require('../middleware/authMiddleware');

router.post('/:jobId', protect, applyForJob);
router.get('/my-applications', protect, getMyApplications);
router.get('/job/:jobId', protect, getJobApplications);
router.get('/check/:jobId', protect, checkApplication);

module.exports = router;
