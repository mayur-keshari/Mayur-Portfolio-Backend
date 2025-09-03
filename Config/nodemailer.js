const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  host: "smtp-relay.brevo.com",  // Brevo SMTP
  port: 587,                     // TLS
  auth: {
    user: process.env.SMTP_USER,     // Brevo login email
    pass: process.env.SMTP_PASSWORD, // Brevo SMTP master password
  },
});

module.exports = transporter;
