const express = require('express');
const router = express.Router();
const { getProfile, updateProfile, uploadProfileImage, uploadResume, changePassword } = require('../controllers/user.controller');
const { protect } = require('../middleware/auth.middleware');
const { uploadProfileImage: uploadImgMiddleware, uploadResume: uploadResumeMiddleware } = require('../config/cloudinary');

router.use(protect);
router.get('/profile', getProfile);
router.put('/profile', updateProfile);
router.put('/profile-image', uploadImgMiddleware.single('image'), uploadProfileImage);
router.put('/resume', uploadResumeMiddleware.single('resume'), uploadResume);
router.put('/change-password', changePassword);

module.exports = router;
