import express from 'express';
import axios from 'axios';

const router = express.Router();

const ML_SERVICE_URL = process.env.ML_SERVICE_URL || 'http://localhost:8001';

router.post('/check-risk', async (req, res) => {
  try {
    const {
      rainfall_mm, humidity_pct, temp_min_c, temp_max_c,
      cases_1wk_ago, cases_2wk_ago, rolling_avg_cases, month
    } = req.body;

    const response = await axios.post(`${ML_SERVICE_URL}/predict`, {
      rainfall_mm, humidity_pct, temp_min_c, temp_max_c,
      cases_1wk_ago, cases_2wk_ago, rolling_avg_cases, month
    });

    res.json(response.data);
  } catch (err) {
    console.error('ML service error:', err.message);
    res.status(500).json({ error: 'Failed to get risk prediction' });
  }
});

export default router;