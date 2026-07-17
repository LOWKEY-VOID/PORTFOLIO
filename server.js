require('dotenv').config();
const express = require('express');
const cors = require('cors');
const nodemailer = require('nodemailer');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// ─── Middleware ───────────────────────────────────────────────
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// ─── Nodemailer Transporter ───────────────────────────────────
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

// ─── Routes ──────────────────────────────────────────────────

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Contact form submission
app.post('/api/contact', async (req, res) => {
  const { name, email, message } = req.body;

  // Basic validation
  if (!name || !email || !message) {
    return res.status(400).json({ success: false, error: 'All fields are required.' });
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({ success: false, error: 'Invalid email address.' });
  }

  if (message.length > 2000) {
    return res.status(400).json({ success: false, error: 'Message too long (max 2000 characters).' });
  }

  try {
    // Mail to portfolio owner
    await transporter.sendMail({
      from: `"Portfolio Contact" <${process.env.EMAIL_USER}>`,
      to: process.env.EMAIL_TO,
      replyTo: email,
      subject: `📬 New Message from ${name} — Portfolio`,
      html: `
        <div style="font-family: 'Helvetica Neue', Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #000; color: #f5f5f7; padding: 40px; border-radius: 12px;">
          <h1 style="font-size: 24px; font-weight: 700; margin-bottom: 8px;">New Portfolio Message</h1>
          <p style="color: #6e6e73; font-size: 14px; margin-bottom: 32px;">Someone reached out through your portfolio</p>
          
          <div style="background: #1d1d1f; padding: 24px; border-radius: 8px; margin-bottom: 20px;">
            <p style="font-size: 13px; color: #aeaeb2; text-transform: uppercase; letter-spacing: 1px; margin-bottom: 6px;">From</p>
            <p style="font-size: 18px; font-weight: 600; color: #f5f5f7;">${name}</p>
            <p style="font-size: 14px; color: #aeaeb2; margin-top: 4px;">${email}</p>
          </div>

          <div style="background: #1d1d1f; padding: 24px; border-radius: 8px;">
            <p style="font-size: 13px; color: #aeaeb2; text-transform: uppercase; letter-spacing: 1px; margin-bottom: 12px;">Message</p>
            <p style="font-size: 15px; color: #f5f5f7; line-height: 1.7;">${message.replace(/\n/g, '<br>')}</p>
          </div>

          <p style="margin-top: 32px; font-size: 12px; color: #3d3d3f;">Sent from ayyappan.dev portfolio at ${new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })} IST</p>
        </div>
      `,
    });

    // Auto-reply to sender
    await transporter.sendMail({
      from: `"Ayyappan A" <${process.env.EMAIL_USER}>`,
      to: email,
      subject: `Thanks for reaching out, ${name.split(' ')[0]}!`,
      html: `
        <div style="font-family: 'Helvetica Neue', Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #000; color: #f5f5f7; padding: 40px; border-radius: 12px;">
          <h1 style="font-size: 24px; font-weight: 700; margin-bottom: 16px;">Message received.</h1>
          <p style="color: #aeaeb2; font-size: 15px; line-height: 1.7; margin-bottom: 24px;">
            Hi ${name.split(' ')[0]}, thanks for getting in touch! I'll review your message and get back to you as soon as possible — usually within 24–48 hours.
          </p>
          <div style="background: #1d1d1f; padding: 24px; border-radius: 8px; margin-bottom: 24px;">
            <p style="font-size: 13px; color: #6e6e73; margin-bottom: 8px;">Your message</p>
            <p style="font-size: 14px; color: #aeaeb2; line-height: 1.6;">${message.replace(/\n/g, '<br>')}</p>
          </div>
          <p style="font-size: 14px; color: #6e6e73;">— Ayyappan A · AI/ML Engineer · Chennai</p>
        </div>
      `,
    });

    res.json({ success: true, message: 'Message sent successfully!' });
  } catch (error) {
    console.error('Email send error:', error.message);
    res.status(500).json({ success: false, error: 'Failed to send message. Please try again.' });
  }
});

// Catch-all → serve frontend
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// ─── Start ────────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`\n🚀 Ayyappan Portfolio Server`);
  console.log(`   Running at → http://localhost:${PORT}`);
  console.log(`   Environment: ${process.env.NODE_ENV || 'development'}\n`);
});
