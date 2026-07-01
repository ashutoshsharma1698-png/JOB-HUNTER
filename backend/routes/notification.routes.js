const express = require('express');
const notifRouter = express.Router();
const asyncHandler = require('express-async-handler');
const { Notification } = require('../models/SavedJob.model');
const { protect } = require('../middleware/auth.middleware');

notifRouter.use(protect);

notifRouter.get('/', asyncHandler(async (req, res) => {
  const notifications = await Notification.find({ userId: req.user._id }).sort('-createdAt').limit(50);
  res.json({ success: true, notifications });
}));

notifRouter.put('/mark-all-read', asyncHandler(async (req, res) => {
  await Notification.updateMany({ userId: req.user._id }, { readStatus: true });
  res.json({ success: true });
}));

notifRouter.put('/:id/read', asyncHandler(async (req, res) => {
  await Notification.findByIdAndUpdate(req.params.id, { readStatus: true });
  res.json({ success: true });
}));

module.exports = notifRouter;
