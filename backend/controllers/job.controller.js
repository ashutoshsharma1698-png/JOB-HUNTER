const asyncHandler = require('express-async-handler');
const Job = require('../models/Job.model');
const Company = require('../models/Company.model');

// @desc    Create job
// @route   POST /api/jobs
// @access  Private (Recruiter)
const createJob = asyncHandler(async (req, res) => {
  const company = await Company.findOne({ recruiterId: req.user._id });
  if (!company) {
    res.status(400);
    throw new Error('Please set up your company profile before posting jobs');
  }

  const job = await Job.create({
    ...req.body,
    companyId: company._id,
    recruiterId: req.user._id
  });

  await job.populate('companyId', 'companyName logo location');

  res.status(201).json({ success: true, message: 'Job posted successfully', job });
});

// @desc    Get all jobs (with filters)
// @route   GET /api/jobs
// @access  Public
const getJobs = asyncHandler(async (req, res) => {
  const {
    keyword, location, category, jobType, experienceLevel,
    salaryMin, salaryMax, isRemote, page = 1, limit = 12, sort = '-createdAt'
  } = req.query;

  const query = { isActive: true };

  if (keyword) {
    query.$or = [
      { title: { $regex: keyword, $options: 'i' } },
      { description: { $regex: keyword, $options: 'i' } },
      { skills: { $in: [new RegExp(keyword, 'i')] } }
    ];
  }
  if (location) query.location = { $regex: location, $options: 'i' };
  if (category) query.category = category;
  if (jobType) query.jobType = jobType;
  if (experienceLevel) query.experienceLevel = experienceLevel;
  if (isRemote === 'true') query.isRemote = true;
  if (salaryMin) query['salary.min'] = { $gte: Number(salaryMin) };
  if (salaryMax) query['salary.max'] = { $lte: Number(salaryMax) };

  const skip = (Number(page) - 1) * Number(limit);
  const total = await Job.countDocuments(query);
  const jobs = await Job.find(query)
    .populate('companyId', 'companyName logo location industry')
    .sort(sort)
    .skip(skip)
    .limit(Number(limit));

  res.json({
    success: true,
    total,
    page: Number(page),
    pages: Math.ceil(total / Number(limit)),
    jobs
  });
});

// @desc    Get single job
// @route   GET /api/jobs/:id
// @access  Public
const getJob = asyncHandler(async (req, res) => {
  const job = await Job.findById(req.params.id)
    .populate('companyId', 'companyName logo location description website industry companySize')
    .populate('recruiterId', 'name email');

  if (!job) {
    res.status(404);
    throw new Error('Job not found');
  }

  job.views += 1;
  await job.save({ validateBeforeSave: false });

  res.json({ success: true, job });
});

// @desc    Update job
// @route   PUT /api/jobs/:id
// @access  Private (Recruiter)
const updateJob = asyncHandler(async (req, res) => {
  const job = await Job.findById(req.params.id);
  if (!job) { res.status(404); throw new Error('Job not found'); }
  if (job.recruiterId.toString() !== req.user._id.toString()) {
    res.status(403); throw new Error('Not authorized to update this job');
  }

  const updated = await Job.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true })
    .populate('companyId', 'companyName logo location');

  res.json({ success: true, message: 'Job updated successfully', job: updated });
});

// @desc    Delete job
// @route   DELETE /api/jobs/:id
// @access  Private (Recruiter/Admin)
const deleteJob = asyncHandler(async (req, res) => {
  const job = await Job.findById(req.params.id);
  if (!job) { res.status(404); throw new Error('Job not found'); }

  const isOwner = job.recruiterId.toString() === req.user._id.toString();
  const isAdmin = req.user.role === 'admin';

  if (!isOwner && !isAdmin) {
    res.status(403); throw new Error('Not authorized to delete this job');
  }

  await job.deleteOne();
  res.json({ success: true, message: 'Job deleted successfully' });
});

// @desc    Get recruiter's own jobs
// @route   GET /api/jobs/my-jobs
// @access  Private (Recruiter)
const getMyJobs = asyncHandler(async (req, res) => {
  const jobs = await Job.find({ recruiterId: req.user._id })
    .populate('companyId', 'companyName logo')
    .sort('-createdAt');

  res.json({ success: true, jobs });
});

module.exports = { createJob, getJobs, getJob, updateJob, deleteJob, getMyJobs };
