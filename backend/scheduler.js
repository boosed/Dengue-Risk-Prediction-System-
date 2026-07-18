import cron from 'node-cron';
import axios from 'axios';
import fs from 'fs';
import { parse } from 'csv-parse/sync';
import pool from './db.js';

const ML_SERVICE_URL = process.env.ML_SERVICE_URL || 'http://localhost:8001';

// Load the synthetic dataset once when the server starts
const csvContent = fs.readFileSync('./data/srilanka_dengue_2026_v2.csv', 'utf-8');
const allRows = parse(csvContent, { columns: true, skip_empty_lines: true });

// Group rows by district, sorted by week, so we can walk through each district's
// weeks in order — simulating "time passing" one scheduler run at a time
const rowsByDistrict = {};
for (const row of allRows) {
  if (!rowsByDistrict[row.district]) rowsByDistrict[row.district] = [];
  rowsByDistrict[row.district].push(row);
}
for (const district in rowsByDistrict) {
  rowsByDistrict[district].sort((a, b) => a.week_start.localeCompare(b.week_start));
}

// Tracks which week index we're on, per district, across scheduler runs
const weekIndex = {};

async function runRiskCheck() {
  console.log('Running scheduled risk check...');

  try {
    const districtsResult = await pool.query('SELECT id, name FROM districts');
    const districts = districtsResult.rows;

    for (const district of districts) {
      const districtRows = rowsByDistrict[district.name];

      if (!districtRows) {
        console.warn(`No dataset rows found for ${district.name}, skipping`);
        continue;
      }

      const currentIndex = weekIndex[district.name] || 0;
      const row = districtRows[currentIndex % districtRows.length];

      const input = {
        rainfall_mm: parseFloat(row.rainfall_mm),
        humidity_pct: parseFloat(row.humidity_pct),
        temp_min_c: parseFloat(row.temp_min_c),
        temp_max_c: parseFloat(row.temp_max_c),
        cases_1wk_ago: parseInt(row.cases_1wk_ago),
        cases_2wk_ago: parseInt(row.cases_2wk_ago),
        rolling_avg_cases: parseFloat(row.rolling_avg_cases) || 0,
        month: new Date(row.week_start).getMonth() + 1,
      };

      const response = await axios.post(`${ML_SERVICE_URL}/predict`, input);
      const { risk_level, confidence } = response.data;

      await pool.query(
        `INSERT INTO risk_predictions (district_id, risk_level, confidence)
         VALUES ($1, $2, $3)`,
        [district.id, risk_level, confidence]
      );

      console.log(`${district.name} (week ${row.week_start}): ${risk_level} (${confidence})`);

      weekIndex[district.name] = currentIndex + 1;
    }
  } catch (err) {
    console.error('Risk check failed:', err.message);
  }
}

cron.schedule('* * * * *', runRiskCheck);

export default runRiskCheck;