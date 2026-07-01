const cloudinary = require('cloudinary').v2;
const multer = require('multer');
const { CloudinaryStorage } = require('multer-storage-cloudinary');

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET
});

// Profile Image Storage
const profileImageStorage = new CloudinaryStorage({
  cloudinary,
  params: {
    folder: '/profiles',
    allowed_formats: ['jpg', 'jpeg', 'png', 'webp'],
    transformation: [{ width: 400, height: 400, crop: 'fill' }]
  }
});

// Resume Storage
const resumeStorage = new CloudinaryStorage({
  cloudinary,
  params: {
    folder: '/resumes',
    allowed_formats: ['pdf', 'doc', 'docx'],
    resource_type: 'raw'
  }
});

// Company Logo Storage
const logoStorage = new CloudinaryStorage({
  cloudinary,
  params: {
    folder: '/logos',
    allowed_formats: ['jpg', 'jpeg', 'png', 'webp'],
    transformation: [{ width: 300, height: 300, crop: 'fill' }]
  }
});

const uploadProfileImage = multer({ storage: profileImageStorage });
const uploadResume = multer({ storage: resumeStorage });
const uploadLogo = multer({ storage: logoStorage });

const deleteFromCloudinary = async (publicId, resourceType = 'image') => {
  try {
    await cloudinary.uploader.destroy(publicId, { resource_type: resourceType });
  } catch (error) {
    console.error('Cloudinary delete error:', error);
  }
};

module.exports = {
  cloudinary,
  uploadProfileImage,
  uploadResume,
  uploadLogo,
  deleteFromCloudinary
};
