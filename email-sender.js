// email-sender.js
const nodemailer = require('nodemailer');

// Use test account or your own email credentials
const transporter = nodemailer.createTransport({
  service: 'gmail', // or any email service
  auth: {
    user: 'your-email@gmail.com',
    pass: 'your-password' // use app password if 2FA enabled
  }
});

const mailOptions = {
  from: 'your-email@gmail.com',
  to: 'your-email@gmail.com',
  subject: 'Test Node.js Email',
  text: 'Hello! This is a test email from Node.js.'
};

transporter.sendMail(mailOptions, (err, info) => {
  if (err) {
    console.error('Error sending email:', err);
  } else {
    console.log('Email sent:', info.response);
  }
});
