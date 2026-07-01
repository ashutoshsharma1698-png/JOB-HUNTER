const express = require('express');
const router = express.Router();
const { applyForJob, getApplications, getJobApplicants, updateApplicationStatus, withdrawApplication } = require('../controllers/application.controller');
const { protect, authorize } = require('../middleware/auth.middleware');

router.use(protect);
router.post('/', authorize('jobseeker'), applyForJob);
router.get('/', getApplications);
router.get('/job/:jobId', authorize('recruiter'), getJobApplicants);
router.put('/:id', authorize('recruiter'), updateApplicationStatus);
router.delete('/:id', authorize('jobseeker'), withdrawApplication);

module.exports = router;
