const pool = require('./config/database');

async function testConnection() {
  try {
    const [result] = await pool.query('SELECT NOW() as now');
    console.log('✅ MySQL Database connected successfully!');
    console.log('Current time from DB:', result[0].now);
    process.exit(0);
  } catch (error) {
    console.error('❌ MySQL connection failed:');
    console.error('Error:', error.message);
    console.error('\nPlease ensure:');
    console.error('1. MySQL is installed and running');
    console.error('2. Database "job_seeker_db" exists');
    console.error('3. Credentials in .env are correct');
    console.error('\nTo create database, run:');
    console.error('mysql -u root -p -e "CREATE DATABASE job_seeker_db;"');
    console.error('\nThen run the schema:');
    console.error('mysql -u root -p job_seeker_db < database/schema-mysql.sql');
    process.exit(1);
  }
}

testConnection();
