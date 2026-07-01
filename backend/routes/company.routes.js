const express = require('express');
const router = express.Router();
const { createCompany, getMyCompany, updateCompany, uploadCompanyLogo, getCompany } = require('../controllers/company.controller');
const { protect, authorize } = require('../middleware/auth.middleware');
const { uploadLogo } = require('../config/cloudinary');

router.get('/:id', getCompany);
router.use(protect, authorize('recruiter'));
router.post('/', createCompany);
router.get('/me/profile', getMyCompany);
router.put('/me/profile', updateCompany);
router.put('/me/logo', uploadLogo.single('logo'), uploadCompanyLogo);

module.exports = router;
