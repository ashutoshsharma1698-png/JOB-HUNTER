const asyncHandler = require('express-async-handler');
const User = require('../models/User.model');
const { deleteFromCloudinary } = require('../config/cloudinary');

// @desc    Get current user profile
// @route   GET /api/users/profile
// @access  Private
const getProfile = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id);
  res.json({ success: true, user });
});

// @desc    Update profile
// @route   PUT /api/users/profile
// @access  Private
const updateProfile = asyncHandler(async (req, res) => {
  const { name, phone, headline, about, skills, education, experience, location, linkedIn, github, portfolio } = req.body;

  const user = await User.findByIdAndUpdate(
    req.user._id,
    { name, phone, headline, about, skills, education, experience, location, linkedIn, github, portfolio },
    { new: true, runValidators: true }
  );

  res.json({ success: true, message: 'Profile updated successfully', user });
});

// @desc    Upload profile image
// @route   PUT /api/users/profile-image
// @access  Private
const uploadProfileImage = asyncHandler(async (req, res) => {
  if (!req.file) {
    res.status(400);
    throw new Error('No image file provided');
  }

  const user = await User.findById(req.user._id);

  // Delete old image from cloudinary
  if (user.profileImage?.public_id) {
    await deleteFromCloudinary(user.profileImage.public_id);
  }

  user.profileImage = {
    public_id: req.file.filename,
    url: req.file.path
  };
  await user.save();

  res.json({ success: true, message: 'Profile image updated', profileImage: user.profileImage });
});

// @desc    Upload resume
// @route   PUT /api/users/resume
// @access  Private
const uploadResume = asyncHandler(async (req, res) => {
  if (!req.file) {
    res.status(400);
    throw new Error('No resume file provided');
  }

  const user = await User.findById(req.user._id);

  if (user.resume?.public_id) {
    await deleteFromCloudinary(user.resume.public_id, 'raw');
  }

  user.resume = {
    public_id: req.file.filename,
    url: req.file.path,
    fileName: req.file.originalname
  };
  await user.save();

  res.json({ success: true, message: 'Resume uploaded successfully', resume: user.resume });
});

// @desc    Change password
// @route   PUT /api/users/change-password
// @access  Private
const changePassword = asyncHandler(async (req, res) => {
  const { currentPassword, newPassword } = req.body;

  const user = await User.findById(req.user._id).select('+password');

  if (!(await user.comparePassword(currentPassword))) {
    res.status(400);
    throw new Error('Current password is incorrect');
  }

  user.password = newPassword;
  await user.save();

  res.json({ success: true, message: 'Password changed successfully' });
});

module.exports = { getProfile, updateProfile, uploadProfileImage, uploadResume, changePassword };
