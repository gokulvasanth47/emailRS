import React from 'react';
import { format } from 'date-fns';

export default function ReminderList({ items, onDelete }) {
  if (!items.length) return <p>No reminders yet.</p>;

  return (
    <table style={{ width: '100%', borderCollapse: 'collapse' }}>
      <thead>
        <tr>
          <th style={{ textAlign: 'left' }}>Title</th>
          <th>To</th>
          <th>Scheduled</th>
          <th>Sent</th>
          <th></th>
        </tr>
      </thead>
      <tbody>
        {items.map(r => (
          <tr key={r._id} style={{ borderTop: '1px solid #ddd' }}>
            <td>{r.title}</td>
            <td>{r.toEmail}</td>
            <td>{r.scheduledAt ? format(new Date(r.scheduledAt), 'yyyy-MM-dd HH:mm') : '-'}</td>
            <td>{r.sent ? `Yes (${r.sentAt ? format(new Date(r.sentAt),'yyyy-MM-dd HH:mm') : ''})` : 'No'}</td>
            <td><button onClick={() => onDelete(r._id)}>Delete</button></td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
