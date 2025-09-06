#!/usr/bin/env node

const mysql = require('mysql2/promise');
require('dotenv').config({ path: '.env.local' });

async function testConnection() {
  let connection;
  
  try {
    console.log('🔌 Testing MySQL connection...');
    
    // Test basic connection using environment variables
    connection = await mysql.createConnection({
      host: process.env.DB_HOST || 'localhost',
      user: process.env.DB_USER || 'root',
      password: process.env.DB_PASSWORD || '',
      port: parseInt(process.env.DB_PORT || '3306')
    });
    
    console.log('✅ Basic connection successful!');
    
    // Test if database exists
    const [databases] = await connection.query('SHOW DATABASES');
    const dbExists = databases.some(db => db.Database === 'school_management');
    
    if (dbExists) {
      console.log('✅ Database "school_management" exists!');
      
      // Test database access
      await connection.query('USE school_management');
      const [tables] = await connection.query('SHOW TABLES');
      console.log('✅ Database access successful!');
      console.log(`📊 Found ${tables.length} tables:`, tables.map(t => Object.values(t)[0]));
      
    } else {
      console.log('⚠️  Database "school_management" does not exist');
      console.log('💡 Run the setup script: npm run db:setup');
    }
    
  } catch (error) {
    console.error('❌ Connection failed:', error.message);
    console.log('\n🔧 Troubleshooting tips:');
    console.log('1. Make sure MySQL is running');
    console.log('2. Check your credentials in .env.local');
    console.log('3. Verify MySQL is accessible on localhost:3306');
    
    if (error.code === 'ECONNREFUSED') {
      console.log('4. MySQL service might not be running');
    } else if (error.code === 'ER_ACCESS_DENIED_ERROR') {
      console.log('4. Check username/password');
    }
    
  } finally {
    if (connection) {
      await connection.end();
    }
  }
}

// Run the test
testConnection();
