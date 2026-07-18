import express from 'express';
import pool from '../db.js';

const router = express.Router();

// Get all contacts for a specific district
router.get('/:districtId', async (req, res) => {
  const { districtId } = req.params;

  try {
    const result = await pool.query(
      'SELECT id, name, phone FROM contacts WHERE district_id = $1 ORDER BY name',
      [districtId]
    );
    res.json(result.rows);
  } catch (err) {
    console.error('Fetch contacts error:', err.message);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// Add a new contact to a district
router.post('/', async (req, res) => {
  const { name, phone, districtId, addedBy } = req.body;

  if (!name || !phone || !districtId) {
    return res.status(400).json({ success: false, message: 'Missing required fields' });
  }

  try {
    const result = await pool.query(
      `INSERT INTO contacts (name, phone, district_id, added_by)
       VALUES ($1, $2, $3, $4)
       RETURNING id, name, phone`,
      [name, phone, districtId, addedBy || null]
    );
    res.status(201).json({ success: true, contact: result.rows[0] });
  } catch (err) {
    console.error('Add contact error:', err.message);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

export default router;