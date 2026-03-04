const fs = require('fs');
const path = require('path');
const { Pool } = require('pg');
require('dotenv').config({ path: path.resolve(__dirname, '..', '.env.local') });

const migrationsDir = path.resolve(__dirname, '..', 'migrations');

const pool = new Pool({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_NAME,
  password: process.env.DB_PASSWORD,
  port: process.env.DB_PORT ? parseInt(process.env.DB_PORT, 10) : undefined,
});

async function runMigrations() {
  try {
    if (!fs.existsSync(migrationsDir)) {
      console.log('No migrations directory found at', migrationsDir);
      process.exit(0);
    }

    const files = fs.readdirSync(migrationsDir)
      .filter(f => f.endsWith('.sql'))
      .sort();

    if (files.length === 0) {
      console.log('No .sql migration files found.');
      process.exit(0);
    }

    for (const file of files) {
      const filePath = path.join(migrationsDir, file);
      const sql = fs.readFileSync(filePath, 'utf8');
      console.log('Applying migration:', file);
      await pool.query(sql);
      console.log('Applied:', file);
    }

    await pool.end();
    console.log('All migrations applied.');
    process.exit(0);
  } catch (err) {
    console.error('Migration failed:', err);
    try { await pool.end(); } catch (e) {}
    process.exit(1);
  }
}

runMigrations();
