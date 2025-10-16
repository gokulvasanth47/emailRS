import React, { useEffect, useState } from 'react';
import { getReminders, createReminder, deleteReminder } from './api';
import ReminderForm from './components/ReminderForm';
import ReminderList from './components/ReminderList';

export default function App() {
  const [reminders, setReminders] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    setLoading(true);
    try {
      const items = await getReminders();
      setReminders(items);
    } catch (err) {
      alert('Failed to load reminders');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const handleCreate = async (data) => {
    try {
      await createReminder(data);
      await load();
    } catch (err) {
      alert('Failed to create');
      console.error(err);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete reminder?')) return;
    try {
      await deleteReminder(id);
      await load();
    } catch (err) {
      alert('Delete failed');
      console.error(err);
    }
  };

  return (
    <div style={{ maxWidth: 800, margin: '20px auto', fontFamily: 'Arial, sans-serif' }}>
      <h1>Email Reminder System</h1>
      <ReminderForm onCreate={handleCreate} />
      <hr />
      <h2>Reminders</h2>
      {loading ? <p>Loading...</p> : <ReminderList items={reminders} onDelete={handleDelete} />}
    </div>
  );
}
