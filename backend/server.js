require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bodyParser = require('body-parser');
const nodeCron = require('node-cron');
const nodemailer = require('nodemailer');
const Reminder = require('./models/Reminder');
const reminderRoutes = require('./routes/reminders');

const {
  PORT = 5000,
  MONGO_URI,
  SMTP_HOST,
  SMTP_PORT,
  SMTP_USER,
  SMTP_PASS,
  FROM_EMAIL
} = process.env;

if (!MONGO_URI) {
  console.error('MONGO_URI missing in env');
  process.exit(1);
}

mongoose.connect(MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
}).then(() => console.log('MongoDB connected'))
  .catch(err => {
    console.error('Mongo connection error', err);
    process.exit(1);
  });

const transporter = nodemailer.createTransport({
  host: SMTP_HOST,
  port: Number(SMTP_PORT || 587),
  secure: Number(SMTP_PORT) === 465, // true for 465
  auth: {
    user: SMTP_USER,
    pass: SMTP_PASS
  }
});

// verify transporter (optional)
transporter.verify().then(() => {
  console.log('SMTP transporter ready');
}).catch(err => {
  console.warn('Warning: SMTP transporter verify failed - check creds if sending fails', err.message);
});

const app = express();
app.use(cors());
app.use(bodyParser.json());
app.use('/api/reminders', reminderRoutes);

app.get('/', (req, res) => res.send('Email Reminder System Backend'));

// scheduler: runs every minute, finds all due reminders not yet sent
nodeCron.schedule('* * * * *', async () => {
  try {
    const now = new Date();
    const due = await Reminder.find({
      sent: false,
      scheduledAt: { $lte: now }
    });

    for (const r of due) {
      try {
        const mailOptions = {
          from: FROM_EMAIL || SMTP_USER,
          to: r.toEmail,
          subject: `Reminder: ${r.title}`,
          text: r.message || `This is a reminder: ${r.title}`,
          html: `<p>${r.message || ''}</p><p><strong>${r.title}</strong></p>`
        };

        await transporter.sendMail(mailOptions);
        r.sent = true;
        r.sentAt = new Date();
        await r.save();
        console.log(`Sent reminder ${r._id} to ${r.toEmail}`);
      } catch (sendErr) {
        console.error(`Failed to send reminder ${r._id}`, sendErr.message);
        // don't mark as sent — could retry next minute
      }
    }
  } catch (err) {
    console.error('Scheduler error', err);
  }
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
