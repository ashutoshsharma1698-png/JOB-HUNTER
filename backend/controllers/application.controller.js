const asyncHandler = require('express-async-handler');
const Application = require('../models/Application.model');
const Job = require('../models/Job.model');
const { Notification } = require('../models/SavedJob.model');
const { sendApplicationStatusEmail } = require('../utils/email.utils');

// @desc    Apply for a job
// @route   POST /api/applications
// @access  Private (JobSeeker)
const applyForJob = asyncHandler(async (req, res) => {
  const { jobId, coverLetter } = req.body;

  const job = await Job.findById(jobId);
  if (!job || !job.isActive) {
    res.status(404); throw new Error('Job not found or no longer active');
  }

  if (job.deadline && new Date(job.deadline) < new Date()) {
    res.status(400); throw new Error('Application deadline has passed');
  }

  const existing = await Application.findOne({ userId: req.user._id, jobId });
  if (existing) {
    res.status(400); throw new Error('You have already applied for this job');
  }

  if (!req.user.resume?.url) {
    res.status(400); throw new Error('Please upload your resume before applying');
  }

  const application = await Application.create({
    userId: req.user._id,
    jobId,
    companyId: job.companyId,
    resume: req.user.resume,
    coverLetter,
    statusHistory: [{ status: 'pending', note: 'Application submitted' }]
  });

  job.applicationsCount += 1;
  await job.save({ validateBeforeSave: false });

  await Notification.create({
    userId: req.user._id,
    message: `Your application for ${job.title} has been submitted successfully!`,
    type: 'application',
    link: `/applied-jobs`
  });

  res.status(201).json({ success: true, message: 'Application submitted successfully', application });
});

// @desc    Get applications (Seeker: own; Recruiter: job applicants)
// @route   GET /api/applications
// @access  Private
const getApplications = asyncHandler(async (req, res) => {
  let applications;

  if (req.user.role === 'jobseeker') {
    applications = await Application.find({ userId: req.user._id })
      .populate('jobId', 'title location jobType salary deadline')
      .populate('companyId', 'companyName logo')
      .sort('-createdAt');
  } else if (req.user.role === 'recruiter') {
    const { jobId } = req.query;
    const filter = { companyId: req.query.companyId };
    if (jobId) filter.jobId = jobId;

    applications = await Application.find(filter)
      .populate('userId', 'name email phone profileImage resume skills')
      .populate('jobId', 'title location')
      .sort('-createdAt');
  }

  res.json({ success: true, applications });
});

// @desc    Get recruiter's applicants for a specific job
// @route   GET /api/applications/job/:jobId
// @access  Private (Recruiter)
const getJobApplicants = asyncHandler(async (req, res) => {
  const job = await Job.findById(req.params.jobId);
  if (!job || job.recruiterId.toString() !== req.user._id.toString()) {
    res.status(403); throw new Error('Not authorized');
  }

  const applications = await Application.find({ jobId: req.params.jobId })
    .populate('userId', 'name email phone profileImage resume headline skills experience')
    .sort('-createdAt');

  res.json({ success: true, applications });
});

// @desc    Update application status
// @route   PUT /api/applications/:id
// @access  Private (Recruiter)
const updateApplicationStatus = asyncHandler(async (req, res) => {
  const { status, note } = req.body;
  const application = await Application.findById(req.params.id)
    .populate('userId', 'name email')
    .populate('jobId', 'title recruiterId');

  if (!application) { res.status(404); throw new Error('Application not found'); }
  if (application.jobId.recruiterId.toString() !== req.user._id.toString()) {
    res.status(403); throw new Error('Not authorized');
  }

  application.status = status;
  application.statusHistory.push({ status, note: note || '' });
  if (req.body.recruiterNote) application.recruiterNote = req.body.recruiterNote;
  await application.save();

  await Notification.create({
    userId: application.userId._id,
    message: `Your application for ${application.jobId.title} status changed to: ${status}`,
    type: 'status',
    link: '/applied-jobs'
  });

  try {
    await sendApplicationStatusEmail(application.userId, application.jobId, status);
  } catch (err) {
    console.error('Status email failed:', err.message);
  }

  res.json({ success: true, message: 'Application status updated', application });
});

// @desc    Withdraw application
// @route   DELETE /api/applications/:id
// @access  Private (JobSeeker)
const withdrawApplication = asyncHandler(async (req, res) => {
  const application = await Application.findById(req.params.id);
  if (!application) { res.status(404); throw new Error('Application not found'); }
  if (application.userId.toString() !== req.user._id.toString()) {
    res.status(403); throw new Error('Not authorized');
  }

  application.status = 'withdrawn';
  application.statusHistory.push({ status: 'withdrawn', note: 'Withdrawn by applicant' });
  await application.save();

  res.json({ success: true, message: 'Application withdrawn' });
});

module.exports = { applyForJob, getApplications, getJobApplicants, updateApplicationStatus, withdrawApplication };
