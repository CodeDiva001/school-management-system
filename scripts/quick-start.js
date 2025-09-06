#!/usr/bin/env node

const mysql = require('mysql2/promise');
const fs = require('fs');
const path = require('path');

console.log('🚀 School Management System - Quick Start');
console.log('==========================================\n');

async function checkPrerequisites() {
  console.log('🔍 Checking prerequisites...');
  
  // Check if .env.local exists
  const envPath = path.join(__dirname, '..', '.env.local');
  if (!fs.existsSync(envPath)) {
    console.log('⚠️  .env.local not found');
    console.log('💡 Copy env.example to .env.local and update your MySQL credentials');
    return false;
  }
  
  // Check if MySQL dependencies are installed
  try {
    require('mysql2');
    require('uuid');
    console.log('✅ MySQL dependencies installed');
  } catch (error) {
    console.log('❌ MySQL dependencies not found');
    console.log('💡 Run: npm install mysql2 uuid --legacy-peer-deps');
    return false;
  }
  
  console.log('✅ Prerequisites check passed\n');
  return true;
}

async function testMySQLConnection() {
  console.log('🔌 Testing MySQL connection...');
  
  try {
    const connection = await mysql.createConnection({
      host: 'localhost',
      user: 'root',
      password: '', // This should come from .env.local
      port: 3306
    });
    
    console.log('✅ MySQL connection successful');
    await connection.end();
    return true;
    
  } catch (error) {
    console.log('❌ MySQL connection failed:', error.message);
    console.log('\n🔧 Please ensure:');
    console.log('1. MySQL is installed and running');
    console.log('2. MySQL is accessible on localhost:3306');
    console.log('3. Your credentials are correct in .env.local');
    return false;
  }
}

async function setupDatabase() {
  console.log('🏗️  Setting up database...');
  
  try {
    const { execSync } = require('child_process');
    execSync('npm run db:setup', { stdio: 'inherit' });
    console.log('✅ Database setup completed');
    return true;
  } catch (error) {
    console.log('❌ Database setup failed');
    return false;
  }
}

async function main() {
  try {
    // Step 1: Check prerequisites
    if (!await checkPrerequisites()) {
      console.log('\n❌ Prerequisites not met. Please fix the issues above.');
      process.exit(1);
    }
    
    // Step 2: Test MySQL connection
    if (!await testMySQLConnection()) {
      console.log('\n❌ MySQL connection failed. Please fix the issues above.');
      process.exit(1);
    }
    
    // Step 3: Setup database
    if (!await setupDatabase()) {
      console.log('\n❌ Database setup failed.');
      process.exit(1);
    }
    
    console.log('\n🎉 Quick start completed successfully!');
    console.log('\n📋 Next steps:');
    console.log('1. Start the application: npm run dev');
    console.log('2. Open http://localhost:3000 in your browser');
    console.log('3. Login with default credentials:');
    console.log('   - Admin: admin / password123');
    console.log('   - Teacher: sarah.johnson / password123');
    console.log('   - Student: john.smith / password123');
    console.log('\n⚠️  Remember to change default passwords in production!');
    
  } catch (error) {
    console.error('\n❌ Quick start failed:', error.message);
    process.exit(1);
  }
}

// Run the quick start
main();
