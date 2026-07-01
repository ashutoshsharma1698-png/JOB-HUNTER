const mongoose = require('mongoose');

const jobSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Job title is required'],
    trim: true
  },
  description: {
    type: String,
    required: [true, 'Job description is required']
  },
  requirements: [{ type: String }],
  responsibilities: [{ type: String }],
  salary: {
    min: { type: Number },
    max: { type: Number },
    currency: { type: String, default: 'INR' },
    period: { type: String, enum: ['hourly', 'monthly', 'yearly'], default: 'yearly' },
    isNegotiable: { type: Boolean, default: false }
  },
  location: {
    type: String,
    required: [true, 'Job location is required']
  },
  isRemote: { type: Boolean, default: false },
  experienceLevel: {
    type: String,
    enum: ['fresher', 'junior', 'mid', 'senior', 'lead', 'manager'],
    required: true
  },
  category: {
    type: String,
    required: [true, 'Job category is required'],
    enum: ['Technology', 'Finance', 'Healthcare', 'Education', 'Marketing', 'Design', 'Sales', 'HR', 'Operations', 'Legal', 'Engineering', 'Other']
  },
  jobType: {
    type: String,
    enum: ['full-time', 'part-time', 'contract', 'internship', 'freelance'],
    required: true
  },
  skills: [{ type: String }],
  openings: { type: Number, default: 1 },
  deadline: { type: Date },
  companyId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Company',
    required: true
  },
  recruiterId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  isActive: { type: Boolean, default: true },
  views: { type: Number, default: 0 },
  applicationsCount: { type: Number, default: 0 }
}, {
  timestamps: true
});

// Index for search
jobSchema.index({ title: 'text', description: 'text', location: 'text' });
jobSchema.index({ category: 1, jobType: 1, experienceLevel: 1 });

module.exports = mongoose.model('Job', jobSchema);
