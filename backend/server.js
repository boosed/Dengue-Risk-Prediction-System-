import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import authRoutes from './routes/auth.js';
import pool from './db.js'
import contactsRoutes from './routes/contacts.js';
import predictRoutes from './routes/predict.js';
import './scheduler.js';
dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());
app.get('/api/db-test', async (req, res) => {
  try {
    const result = await pool.query('SELECT NOW()');
    res.json({ success: true, time: result.rows[0] });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});
app.use('/api', predictRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/contacts', contactsRoutes);
app.get('/', (req, res) => {
  res.json({ message: 'Dengue alert backend is running' });
});
import { sendAlert } from './sms.js';

app.get('/api/test-sms', async (req, res) => {
  const result = await sendAlert('94761908064', 'Colombo', 'High');
  res.json({ sent: result });
});
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});