import React, { useState } from 'react';
import { formatISO } from 'date-fns';

export default function ReminderForm({ onCreate }) {
  const [title, setTitle] = useState('');
  const [message, setMessage] = useState('');
  const [toEmail, setToEmail] = useState('');
  const [scheduledAt, setScheduledAt] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title || !toEmail || !scheduledAt) {
      alert('Please fill title, email and scheduled time');
      return;
    }
    // scheduledAt is in local input; keep as ISO string
    const payload = {
      title,
      message,
      toEmail,
      scheduledAt: scheduledAt // browser supplies "YYYY-MM-DDTHH:MM"
    };
    await onCreate(payload);
    setTitle(''); setMessage(''); setToEmail(''); setScheduledAt('');
  };

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <label>Title<br />
          <input value={title} onChange={e => setTitle(e.target.value)} required />
        </label>
      </div>
      <div>
        <label>Message<br />
          <textarea value={message} onChange={e => setMessage(e.target.value)} rows={3} />
        </label>
      </div>
      <div>
        <label>To (email)<br />
          <input type="email" value={toEmail} onChange={e => setToEmail(e.target.value)} required />
        </label>
      </div>
      <div>
        <label>Scheduled (local date & time)<br />
          <input type="datetime-local" value={scheduledAt} onChange={e => setScheduledAt(e.target.value)} required />
        </label>
      </div>
      <button type="submit" style={{ marginTop: 8 }}>Create Reminder</button>
    </form>
  );
}
