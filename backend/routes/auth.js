import express from 'express';
import bcrypt from 'bcrypt';
import pool from '../db.js';

const router = express.Router();

router.post('/login', async (req, res) => {
  const { username, password } = req.body;

  try {
    const result = await pool.query(
      `SELECT leaders.id, leaders.username, leaders.password, districts.name AS district
       FROM leaders
       JOIN districts ON leaders.district_id = districts.id
       WHERE leaders.username = $1`,
      [username]
    );

    if (result.rows.length === 0) {
      return res.status(401).json({ success: false, message: 'Invalid credentials' });
    }

    const leader = result.rows[0];

    const passwordMatches = await bcrypt.compare(password, leader.password);

    if (!passwordMatches) {
      return res.status(401).json({ success: false, message: 'Invalid credentials' });
    }

    return res.json({
      success: true,
      token: 'fake-jwt-token',
      district: leader.district,
    });
  } catch (err) {
    console.error('Login error:', err.message);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

export default router;