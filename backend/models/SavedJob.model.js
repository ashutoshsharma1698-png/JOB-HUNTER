const mongoose = require('mongoose');

const savedJobSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  jobId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Job',
    required: true
  }
}, { timestamps: true });

savedJobSchema.index({ userId: 1, jobId: 1 }, { unique: true });

const notificationSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  message: {
    type: String,
    required: true
  },
  type: {
    type: String,
    enum: ['application', 'status', 'job', 'system', 'alert'],
    default: 'system'
  },
  link: String,
  readStatus: {
    type: Boolean,
    default: false
  }
}, { timestamps: true });

const SavedJob = mongoose.model('SavedJob', savedJobSchema);
const Notification = mongoose.model('Notification', notificationSchema);

module.exports = { SavedJob, Notification };
