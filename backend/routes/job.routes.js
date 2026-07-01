const express = require('express');
const router = express.Router();
const { createJob, getJobs, getJob, updateJob, deleteJob, getMyJobs } = require('../controllers/job.controller');
const { protect, authorize } = require('../middleware/auth.middleware');

router.get('/', getJobs);
router.get('/my-jobs', protect, authorize('recruiter'), getMyJobs);
router.get('/:id', getJob);
router.post('/', protect, authorize('recruiter'), createJob);
router.put('/:id', protect, authorize('recruiter'), updateJob);
router.delete('/:id', protect, authorize('recruiter', 'admin'), deleteJob);

module.exports = router;
