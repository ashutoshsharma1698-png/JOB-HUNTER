const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST,
  port: process.env.EMAIL_PORT,
  secure: false,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

const sendEmail = async ({ to, subject, html }) => {
  try {
    const info = await transporter.sendMail({
      from: process.env.EMAIL_FROM,
      to,
      subject,
      html
    });
    return info;
  } catch (error) {
    console.error('Email send error:', error);
    throw error;
  }
};

const sendWelcomeEmail = async (user) => {
  await sendEmail({
    to: user.email,
    subject: 'Welcome to Job Hunter!',
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 40px; text-align: center;">
          <h1 style="color: white; margin: 0;">Job Hunter</h1>
        </div>
        <div style="padding: 40px; background: #f9f9f9;">
          <h2>Welcome, ${user.name}! 🎉</h2>
          <p>Your account has been created successfully. You're now part of the Job Hunter community.</p>
          <p>Start exploring thousands of job opportunities tailored just for you.</p>
          <a href="${process.env.CLIENT_URL}" style="display: inline-block; background: #667eea; color: white; padding: 12px 30px; border-radius: 6px; text-decoration: none; margin: 20px 0;">
            Explore Jobs
          </a>
        </div>
        <div style="text-align: center; padding: 20px; color: #888; font-size: 12px;">
          © 2026 Job Hunter. All rights reserved.
        </div>
      </div>
    `
  });
};

const sendPasswordResetEmail = async (user, resetToken) => {
  const resetUrl = `${process.env.CLIENT_URL}/reset-password/${resetToken}`;
  await sendEmail({
    to: user.email,
    subject: 'Password Reset Request - Job Hunter',
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 40px; text-align: center;">
          <h1 style="color: white; margin: 0;">Job Hunter</h1>
        </div>
        <div style="padding: 40px; background: #f9f9f9;">
          <h2>Password Reset Request</h2>
          <p>Hi ${user.name}, you requested a password reset.</p>
          <p>Click the button below to reset your password. This link expires in 15 minutes.</p>
          <a href="${resetUrl}" style="display: inline-block; background: #667eea; color: white; padding: 12px 30px; border-radius: 6px; text-decoration: none; margin: 20px 0;">
            Reset Password
          </a>
          <p style="color: #888; font-size: 12px;">If you did not request this, please ignore this email.</p>
        </div>
      </div>
    `
  });
};

const sendApplicationStatusEmail = async (user, job, status) => {
  const statusMessages = {
    reviewed: 'Your application has been reviewed',
    shortlisted: 'Congratulations! You have been shortlisted',
    interview: 'You have been invited for an interview',
    offered: 'You have received a job offer!',
    hired: 'Congratulations! You have been hired!',
    rejected: 'Your application was not selected'
  };

  await sendEmail({
    to: user.email,
    subject: `Application Update: ${job.title} - Job Hunter`,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 40px; text-align: center;">
          <h1 style="color: white; margin: 0;">Job Hunter</h1>
        </div>
        <div style="padding: 40px; background: #f9f9f9;">
          <h2>${statusMessages[status] || 'Application Status Update'}</h2>
          <p>Hi ${user.name},</p>
          <p>Your application for <strong>${job.title}</strong> has been updated.</p>
          <p>New Status: <strong style="color: #667eea;">${status.charAt(0).toUpperCase() + status.slice(1)}</strong></p>
          <a href="${process.env.CLIENT_URL}/applied-jobs" style="display: inline-block; background: #667eea; color: white; padding: 12px 30px; border-radius: 6px; text-decoration: none; margin: 20px 0;">
            View Application
          </a>
        </div>
      </div>
    `
  });
};

module.exports = { sendEmail, sendWelcomeEmail, sendPasswordResetEmail, sendApplicationStatusEmail };
