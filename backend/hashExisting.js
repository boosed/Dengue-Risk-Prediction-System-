import bcrypt from 'bcrypt';
import pool from './db.js';

async function hashExistingPassword() {
  const plainPassword = 'demo1234';
  const hashed = await bcrypt.hash(plainPassword, 10);

  await pool.query(
    'UPDATE leaders SET password = $1 WHERE username = $2',
    [hashed, 'colombo.leader']
  );

  console.log('Password updated to hashed version:', hashed);
  process.exit();
}

hashExistingPassword();