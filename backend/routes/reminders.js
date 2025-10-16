const express = require('express');
const router = express.Router();
const controller = require('../controllers/reminderController');

router.post('/', controller.createReminder);
router.get('/', controller.getAllReminders);
router.get('/:id', controller.getReminder);
router.delete('/:id', controller.deleteReminder);

module.exports = router;
