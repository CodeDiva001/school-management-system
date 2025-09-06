#!/usr/bin/env node

const mysql = require('mysql2/promise');
const fs = require('fs');
const path = require('path');
require('dotenv').config({ path: '.env.local' });

// Database configuration
const config = {
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  port: parseInt(process.env.DB_PORT || '3306'),
  multipleStatements: true
};

async function resetDatabase() {
  let connection;
  
  try {
    console.log('🔌 Connecting to MySQL...');
    console.log(`📡 Using: ${config.host}:${config.port} as ${config.user}`);
    connection = await mysql.createConnection(config);
    
    console.log('🗑️  Dropping existing database...');
    await connection.execute('DROP DATABASE IF EXISTS school_management');
    console.log('✅ Database dropped successfully!');
    
    console.log('🏗️  Recreating database and tables...');
    const schemaPath = path.join(__dirname, '..', 'database', 'schema.sql');
    const schema = fs.readFileSync(schemaPath, 'utf8');
    
    // Split the schema into individual statements
    const statements = schema.split(';').filter(stmt => stmt.trim());
    
    // First, create the database
    await connection.query(statements[0]);
    
    // Then select it
    await connection.query('USE school_management');
    
    // Now create the tables (skip the first statement which creates the database)
    for (let i = 1; i < statements.length; i++) {
      const statement = statements[i];
      if (statement.trim()) {
        await connection.query(statement);
      }
    }
    
    console.log('✅ Database schema recreated successfully!');
    
    console.log('🌱 Seeding database with sample data...');
    const seedPath = path.join(__dirname, '..', 'database', 'seed.sql');
    const seed = fs.readFileSync(seedPath, 'utf8');
    
    // Split the seed into individual statements
    const seedStatements = seed.split(';').filter(stmt => stmt.trim());
    
    for (const statement of seedStatements) {
      if (statement.trim()) {
        await connection.query(statement);
      }
    }
    console.log('✅ Database reseeded successfully!');
    
    console.log('\n🎉 Database reset completed successfully!');
    console.log('\n📋 You can now:');
    console.log('1. Start the application: npm run dev');
    console.log('2. Test the connection: npm run db:test');
    
  } catch (error) {
    console.error('❌ Error resetting database:', error.message);
    process.exit(1);
  } finally {
    if (connection) {
      await connection.end();
    }
  }
}

// Run the reset
resetDatabase();
