const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config();

const User = require('./models/User.model');
const Job = require('./models/Job.model');
const Company = require('./models/Company.model');

const seed = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ Connected to MongoDB');

    // Clear existing demo data
    await User.deleteMany({ email: { $in: ['admin@demo.com', 'recruiter@demo.com', 'jobseeker@demo.com'] } });

    const hashed = await bcrypt.hash('demo123', 12);

    // Create Admin
    const admin = await User.create({
      name: 'Admin User',
      email: 'admin@demo.com',
      password: hashed,
      role: 'admin',
      isVerified: true,
    });

    // Create Recruiter
    const recruiter = await User.create({
      name: 'Tech Recruiter',
      email: 'recruiter@demo.com',
      password: hashed,
      role: 'recruiter',
      isVerified: true,
      headline: 'HR Manager at TechCorp',
    });

    // Create Company
    const company = await Company.create({
      companyName: 'TechCorp India',
      description: 'Leading software solutions company building next-gen products.',
      location: 'Bangalore, Karnataka',
      industry: 'Technology',
      companySize: '201-500',
      website: 'https://techcorp.example.com',
      recruiterId: recruiter._id,
      isVerified: true,
    });

    // Create Job Seeker
    const seeker = await User.create({
      name: 'Arjun Sharma',
      email: 'jobseeker@demo.com',
      password: hashed,
      role: 'jobseeker',
      isVerified: true,
      headline: 'Full Stack Developer | React | Node.js',
      about: 'Passionate developer with 3 years of experience building scalable web applications.',
      skills: ['React', 'Node.js', 'MongoDB', 'JavaScript', 'TypeScript', 'Git'],
      location: 'Pune, Maharashtra',
    });

    // Create Sample Jobs
    const sampleJobs = [
      {
        title: 'Senior React Developer',
        description: 'We are looking for an experienced React developer to join our growing team.',
        requirements: ['3+ years React experience', 'Redux/Zustand knowledge', 'REST API integration'],
        skills: ['React', 'Redux', 'JavaScript', 'TypeScript', 'CSS'],
        salary: { min: 1500000, max: 2500000, currency: 'INR', period: 'yearly' },
        location: 'Bangalore',
        experienceLevel: 'senior',
        category: 'Technology',
        jobType: 'full-time',
        openings: 2,
        isRemote: false,
        companyId: company._id,
        recruiterId: recruiter._id,
      },
      {
        title: 'Node.js Backend Engineer',
        description: 'Build and maintain robust backend services and RESTful APIs.',
        requirements: ['Node.js proficiency', 'MongoDB/SQL experience', 'Docker knowledge preferred'],
        skills: ['Node.js', 'Express', 'MongoDB', 'Docker', 'REST APIs'],
        salary: { min: 1200000, max: 2000000, currency: 'INR', period: 'yearly' },
        location: 'Remote',
        experienceLevel: 'mid',
        category: 'Technology',
        jobType: 'full-time',
        openings: 1,
        isRemote: true,
        companyId: company._id,
        recruiterId: recruiter._id,
      },
      {
        title: 'UI/UX Designer',
        description: 'Design beautiful and intuitive user interfaces for our web and mobile applications.',
        requirements: ['Figma expertise', 'User research skills', 'Prototyping experience'],
        skills: ['Figma', 'Adobe XD', 'Prototyping', 'User Research'],
        salary: { min: 800000, max: 1500000, currency: 'INR', period: 'yearly' },
        location: 'Mumbai',
        experienceLevel: 'junior',
        category: 'Design',
        jobType: 'full-time',
        openings: 1,
        isRemote: false,
        companyId: company._id,
        recruiterId: recruiter._id,
      },
    ];

    await Job.insertMany(sampleJobs);

    console.log('\n✅ Seed data created successfully!\n');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log('🔑 Demo Login Credentials:');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log('👤 Job Seeker : jobseeker@demo.com / demo123');
    console.log('🏢 Recruiter  : recruiter@demo.com / demo123');
    console.log('🛡️  Admin      : admin@demo.com     / demo123');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');

    process.exit(0);
  } catch (err) {
    console.error('❌ Seed error:', err.message);
    process.exit(1);
  }
};

seed();
