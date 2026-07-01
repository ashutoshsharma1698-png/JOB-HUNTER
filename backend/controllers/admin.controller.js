const asyncHandler = require('express-async-handler');
const User = require('../models/User.model');
const Job = require('../models/Job.model');
const Application = require('../models/Application.model');
const Company = require('../models/Company.model');

const getDashboardStats = asyncHandler(async (req, res) => {
  const [totalUsers, totalJobs, totalApplications, totalCompanies,
    jobSeekers, recruiters, activeJobs, recentUsers] = await Promise.all([
    User.countDocuments(),
    Job.countDocuments(),
    Application.countDocuments(),
    Company.countDocuments(),
    User.countDocuments({ role: 'jobseeker' }),
    User.countDocuments({ role: 'recruiter' }),
    Job.countDocuments({ isActive: true }),
    User.find().sort('-createdAt').limit(5).select('name email role createdAt')
  ]);

  res.json({
    success: true,
    stats: { totalUsers, totalJobs, totalApplications, totalCompanies, jobSeekers, recruiters, activeJobs },
    recentUsers
  });
});

const getAllUsers = asyncHandler(async (req, res) => {
  const { role, page = 1, limit = 20, search } = req.query;
  const query = {};
  if (role) query.role = role;
  if (search) query.$or = [
    { name: { $regex: search, $options: 'i' } },
    { email: { $regex: search, $options: 'i' } }
  ];

  const skip = (Number(page) - 1) * Number(limit);
  const total = await User.countDocuments(query);
  const users = await User.find(query).sort('-createdAt').skip(skip).limit(Number(limit));

  res.json({ success: true, total, page: Number(page), pages: Math.ceil(total / Number(limit)), users });
});

const deleteUser = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id);
  if (!user) { res.status(404); throw new Error('User not found'); }
  if (user.role === 'admin') { res.status(403); throw new Error('Cannot delete admin user'); }
  await user.deleteOne();
  res.json({ success: true, message: 'User deleted' });
});

const toggleUserStatus = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id);
  if (!user) { res.status(404); throw new Error('User not found'); }
  user.isActive = !user.isActive;
  await user.save({ validateBeforeSave: false });
  res.json({ success: true, message: `User ${user.isActive ? 'activated' : 'deactivated'}`, isActive: user.isActive });
});

const getAllJobs = asyncHandler(async (req, res) => {
  const { page = 1, limit = 20 } = req.query;
  const skip = (Number(page) - 1) * Number(limit);
  const total = await Job.countDocuments();
  const jobs = await Job.find().populate('companyId', 'companyName').populate('recruiterId', 'name email')
    .sort('-createdAt').skip(skip).limit(Number(limit));
  res.json({ success: true, total, jobs });
});

const deleteJobAdmin = asyncHandler(async (req, res) => {
  const job = await Job.findByIdAndDelete(req.params.id);
  if (!job) { res.status(404); throw new Error('Job not found'); }
  res.json({ success: true, message: 'Job deleted by admin' });
});

module.exports = { getDashboardStats, getAllUsers, deleteUser, toggleUserStatus, getAllJobs, deleteJobAdmin };
