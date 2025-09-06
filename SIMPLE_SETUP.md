# 🚀 Simple MySQL Setup Guide

This guide will help you set up the School Management System with MySQL in just a few steps.

## 📋 Prerequisites

- MySQL Server installed and running
- MySQL Workbench (or any MySQL client)
- Node.js and npm installed

## 🎯 Quick Setup (3 Steps)

### Step 1: Create Environment File

Create a file called `.env.local` in your project root with:

```env
# Database Configuration
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password_here
DB_NAME=school_management
DB_PORT=3306

# Next.js Configuration
NEXTAUTH_SECRET=your_secret_key_here
NEXTAUTH_URL=http://localhost:3000
```

**Replace `your_mysql_password_here` with your actual MySQL root password.**

### Step 2: Run SQL Scripts in MySQL Workbench

1. **Open MySQL Workbench** and connect to your MySQL server
2. **Create a new query tab** and run this first:

```sql
CREATE DATABASE IF NOT EXISTS school_management;
USE school_management;
```

3. **Copy and paste** the contents of `database/schema.sql` into a new query tab and run it
4. **Copy and paste** the contents of `database/seed.sql` into a new query tab and run it

### Step 3: Start the Application

```bash
npm install
npm run dev
```

Open http://localhost:3000 in your browser.

## 🔐 Default Login Credentials

After running the seed script, you can log in with:

- **Admin**: `admin` / `password123`
- **Teacher**: `sarah.johnson` / `password123`
- **Student**: `john.smith` / `password123`

## 🚨 Troubleshooting

### Connection Issues
- Make sure MySQL is running
- Check your password in `.env.local`
- Verify MySQL is accessible on localhost:3306

### Database Issues
- Make sure you ran both SQL scripts
- Check that all tables were created (should see 10 tables)
- Verify the seed data was inserted

## 📊 What Gets Created

The SQL scripts will create:

- **Database**: `school_management`
- **Tables**: 10 tables including users, students, teachers, courses, grades, etc.
- **Sample Data**: Default users and sample records
- **Indexes**: Performance optimizations

## 🎉 You're Done!

Once you've completed these 3 steps, your application will:
- Connect to MySQL instead of localStorage
- Use proper user authentication
- Store all data persistently in the database
- Support multiple users simultaneously

---

**That's it! No complex scripts or setup tools needed.** 🎯
