import axios from 'axios';

const API_BASE = process.env.REACT_APP_API_BASE || 'http://localhost:5000/api';

export const getReminders = () => axios.get(`${API_BASE}/reminders`).then(r => r.data);
export const createReminder = (payload) => axios.post(`${API_BASE}/reminders`, payload).then(r => r.data);
export const deleteReminder = (id) => axios.delete(`${API_BASE}/reminders/${id}`).then(r => r.data);
