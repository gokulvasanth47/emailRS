const mongoose = require('mongoose');

const ReminderSchema = new mongoose.Schema({
  title: { type: String, required: true },
  message: { type: String, default: '' },
  toEmail: { type: String, required: true },
  scheduledAt: { type: Date, required: true }, // ISO date
  sent: { type: Boolean, default: false },
  sentAt: { type: Date, default: null },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Reminder', ReminderSchema);
