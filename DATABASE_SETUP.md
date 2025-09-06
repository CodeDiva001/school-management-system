# 🗄️ MySQL Database Setup Guide

This guide will help you set up MySQL for the School Management System and connect it to your Next.js application.

## 📋 Prerequisites

- MySQL Server installed and running on localhost
- Node.js and npm installed
- Access to MySQL root user or a user with database creation privileges

## 🚀 Quick Setup

### 1. Install MySQL Dependencies

```bash
npm install mysql2 uuid
npm install --save-dev @types/uuid
```

### 2. Create Environment File

Copy the example environment file and update it with your MySQL credentials:

```bash
cp env.example .env.local
```

Edit `.env.local` with your MySQL settings:

```env
# Database Configuration
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_actual_password
DB_NAME=school_management
DB_PORT=3306

# Next.js Configuration
NEXTAUTH_SECRET=your_secret_key_here
NEXTAUTH_URL=http://localhost:3000
```

### 3. Run Database Setup Script

```bash
node scripts/setup-database.js
```

This script will:
- Connect to MySQL
- Create the `school_management` database
- Create all necessary tables
- Seed the database with sample data

## 🔧 Manual Setup (Alternative)

If you prefer to set up the database manually:

### 1. Connect to MySQL

```bash
mysql -u root -p
```

### 2. Create Database

```sql
CREATE DATABASE school_management;
USE school_management;
```

### 3. Run Schema Script

```bash
mysql -u root -p school_management < database/schema.sql
```

### 4. Seed Database

```bash
mysql -u root -p school_management < database/seed.sql
```

## 📊 Database Schema Overview

The database includes the following tables:

- **users** - Authentication and user profiles
- **students** - Student information and academic records
- **teachers** - Teacher information and departments
- **courses** - Course details and instructor assignments
- **classes** - Class information and academic years
- **grades** - Student grades and assessments
- **notifications** - System notifications and announcements
- **calendar_events** - Calendar events and scheduling
- **enrollments** - Student-course and student-class relationships

## 🔐 Default Login Credentials

After seeding, you can log in with:

- **Admin**: `admin` / `password123`
- **Teacher**: `sarah.johnson` / `password123`
- **Student**: `john.smith` / `password123`

**⚠️ Important**: Change these passwords in production!

## 🚨 Troubleshooting

### Connection Issues

1. **Check MySQL Service**
   ```bash
   # Windows
   net start mysql
   
   # macOS/Linux
   sudo systemctl start mysql
   ```

2. **Verify Credentials**
   - Ensure username and password are correct
   - Check if user has proper privileges

3. **Port Conflicts**
   - Default MySQL port is 3306
   - Check if another service is using this port

### Permission Issues

If you get permission errors:

```sql
-- Grant privileges to your user
GRANT ALL PRIVILEGES ON school_management.* TO 'your_user'@'localhost';
FLUSH PRIVILEGES;
```

### Database Already Exists

If the database already exists:

```sql
DROP DATABASE IF EXISTS school_management;
```

Then run the setup script again.

## 🔄 Migration from localStorage

The application now uses MySQL instead of localStorage. Key changes:

1. **Data Persistence**: All data is now stored in MySQL
2. **User Authentication**: Proper user management with hashed passwords
3. **Relationships**: Proper foreign key relationships between entities
4. **Scalability**: Can handle multiple users and larger datasets

## 📱 Testing the Connection

After setup, test the database connection:

```bash
npm run dev
```

The application should now connect to MySQL and display data from the database instead of localStorage.

## 🛠️ Development vs Production

### Development
- Use localhost MySQL instance
- Sample data included
- Debug mode enabled

### Production
- Use production MySQL server
- Remove sample data
- Enable proper security measures
- Use environment variables for sensitive data

## 📚 Additional Resources

- [MySQL Documentation](https://dev.mysql.com/doc/)
- [mysql2 Package](https://github.com/sidorares/node-mysql2)
- [Next.js Environment Variables](https://nextjs.org/docs/basic-features/environment-variables)

## 🆘 Need Help?

If you encounter issues:

1. Check the console for error messages
2. Verify MySQL service is running
3. Confirm database credentials are correct
4. Ensure all dependencies are installed
5. Check if the database and tables were created successfully

---

**Happy coding! 🎉**
