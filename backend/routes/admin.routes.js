const express = require('express');
const router = express.Router();
const { getDashboardStats, getAllUsers, deleteUser, toggleUserStatus, getAllJobs, deleteJobAdmin } = require('../controllers/admin.controller');
const { protect, authorize } = require('../middleware/auth.middleware');

router.use(protect, authorize('admin'));
router.get('/dashboard', getDashboardStats);
router.get('/users', getAllUsers);
router.delete('/users/:id', deleteUser);
router.put('/users/:id/toggle', toggleUserStatus);
router.get('/jobs', getAllJobs);
router.delete('/jobs/:id', deleteJobAdmin);

module.exports = router;
