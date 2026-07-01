const asyncHandler = require('express-async-handler');
const Company = require('../models/Company.model');
const { deleteFromCloudinary } = require('../config/cloudinary');

const createCompany = asyncHandler(async (req, res) => {
  const existing = await Company.findOne({ recruiterId: req.user._id });
  if (existing) { res.status(400); throw new Error('Company profile already exists'); }

  const company = await Company.create({ ...req.body, recruiterId: req.user._id });
  res.status(201).json({ success: true, message: 'Company created', company });
});

const getMyCompany = asyncHandler(async (req, res) => {
  const company = await Company.findOne({ recruiterId: req.user._id });
  if (!company) { res.status(404); throw new Error('Company not found'); }
  res.json({ success: true, company });
});

const updateCompany = asyncHandler(async (req, res) => {
  const company = await Company.findOneAndUpdate(
    { recruiterId: req.user._id },
    req.body,
    { new: true, runValidators: true }
  );
  if (!company) { res.status(404); throw new Error('Company not found'); }
  res.json({ success: true, message: 'Company updated', company });
});

const uploadCompanyLogo = asyncHandler(async (req, res) => {
  if (!req.file) { res.status(400); throw new Error('No file provided'); }
  const company = await Company.findOne({ recruiterId: req.user._id });
  if (!company) { res.status(404); throw new Error('Company not found'); }

  if (company.logo?.public_id) await deleteFromCloudinary(company.logo.public_id);

  company.logo = { public_id: req.file.filename, url: req.file.path };
  await company.save();
  res.json({ success: true, logo: company.logo });
});

const getCompany = asyncHandler(async (req, res) => {
  const company = await Company.findById(req.params.id);
  if (!company) { res.status(404); throw new Error('Company not found'); }
  res.json({ success: true, company });
});

module.exports = { createCompany, getMyCompany, updateCompany, uploadCompanyLogo, getCompany };
