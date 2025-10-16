
const Reminder = require('../models/Reminder');

/**
 * Create a reminder
 */
exports.createReminder = async (req, res) => {
  try {
    const { title, message, toEmail, scheduledAt } = req.body;
    if (!title || !toEmail || !scheduledAt) {
      return res.status(400).json({ error: 'title, toEmail and scheduledAt are required' });
    }
    const reminder = new Reminder({
      title,
      message,
      toEmail,
      scheduledAt: new Date(scheduledAt)
    });
    await reminder.save();
    return res.status(201).json(reminder);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'Server error' });
  }
};

exports.getAllReminders = async (req, res) => {
  try {
    const reminders = await Reminder.find().sort({ scheduledAt: 1 });
    res.json(reminders);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
};

exports.getReminder = async (req, res) => {
  try {
    const rem = await Reminder.findById(req.params.id);
    if (!rem) return res.status(404).json({ error: 'Not found' });
    res.json(rem);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
};

exports.deleteReminder = async (req, res) => {
  try {
    await Reminder.findByIdAndDelete(req.params.id);
    res.json({ success: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
};
