const nodemailer = require('nodemailer');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '../.env') });

let transporter = null;
let emailConfigured = false;

try {
  if (process.env.EMAIL_USER && process.env.EMAIL_PASSWORD) {
    transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASSWORD,
      },
    });

    // Verify connection
    transporter.verify((error, success) => {
      if (error) {
        console.log('❌ Email configuration error:', error.message);
        console.log('⚠️ OTP will only be shown in console');
        emailConfigured = false;
      } else {
        console.log('✅ Email server is ready to send OTP emails');
        emailConfigured = true;
      }
    });
  } else {
    console.log('⚠️ Email credentials not found in .env');
    console.log('⚠️ OTP will only be shown in console');
  }
} catch (error) {
  console.log('❌ Email transporter error:', error.message);
  console.log('⚠️ OTP will only be shown in console');
}

const sendOTPEmail = async (email, otp) => {
  // Always log OTP to console for backup
  console.log('\n=================================');
  console.log('📧 OTP EMAIL');
  console.log('=================================');
  console.log(`To: ${email}`);
  console.log(`OTP: ${otp}`);
  console.log('=================================\n');

  // If no transporter, just return success (OTP is in console)
  if (!transporter) {
    console.log('⚠️ Email not sent (using console OTP only)');
    return true;
  }

  const mailOptions = {
    from: `"Job Seeker Platform" <${process.env.EMAIL_USER}>`,
    to: email,
    subject: 'Job Seeker Platform - Email Verification OTP',
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); border-radius: 10px;">
        <div style="background: white; padding: 30px; border-radius: 10px;">
          <h2 style="color: #667eea; text-align: center;">Email Verification</h2>
          <p style="font-size: 16px; color: #333;">Hello,</p>
          <p style="font-size: 16px; color: #333;">Your OTP for email verification is:</p>
          <div style="background: #f5f5f5; padding: 20px; text-align: center; border-radius: 8px; margin: 20px 0;">
            <h1 style="color: #667eea; font-size: 36px; margin: 0; letter-spacing: 5px;">${otp}</h1>
          </div>
          <p style="font-size: 14px; color: #666;">This OTP will expire in 10 minutes.</p>
          <p style="font-size: 14px; color: #666;">If you didn't request this, please ignore this email.</p>
          <hr style="border: none; border-top: 1px solid #eee; margin: 20px 0;">
          <p style="font-size: 12px; color: #999; text-align: center;">Job Seeker Platform</p>
        </div>
      </div>
    `,
    text: `Your OTP for email verification is: ${otp}. This OTP will expire in 10 minutes.`
  };

  try {
    const info = await transporter.sendMail(mailOptions);
    console.log('✅ Email sent successfully!');
    console.log('📧 Message ID:', info.messageId);
    return true;
  } catch (error) {
    console.error('❌ Email sending failed:', error.message);
    console.log('⚠️ But OTP is shown above in console - user can still verify');
    return true; // Still return true to allow registration
  }
};

module.exports = { sendOTPEmail };
