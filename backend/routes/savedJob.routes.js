const express = require('express');
const router = express.Router();
const asyncHandler = require('express-async-handler');
const { SavedJob } = require('../models/SavedJob.model');
const { protect } = require('../middleware/auth.middleware');

router.use(protect);

router.get('/', asyncHandler(async (req, res) => {
  const saved = await SavedJob.find({ userId: req.user._id })
    .populate({ path: 'jobId', populate: { path: 'companyId', select: 'companyName logo' } })
    .sort('-createdAt');
  res.json({ success: true, savedJobs: saved });
}));

router.post('/', asyncHandler(async (req, res) => {
  const { jobId } = req.body;
  const exists = await SavedJob.findOne({ userId: req.user._id, jobId });
  if (exists) { res.status(400); throw new Error('Job already saved'); }
  await SavedJob.create({ userId: req.user._id, jobId });
  res.status(201).json({ success: true, message: 'Job saved' });
}));

router.delete('/:jobId', asyncHandler(async (req, res) => {
  await SavedJob.findOneAndDelete({ userId: req.user._id, jobId: req.params.jobId });
  res.json({ success: true, message: 'Job removed from saved' });
}));

module.exports = router;
