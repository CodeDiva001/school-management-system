-- Update Schema Script for School Management System
-- Run this script to add missing tables and fix existing ones

USE school_management;

-- Add missing tables if they don't exist

-- Teacher course assignments (many-to-many relationship)
CREATE TABLE IF NOT EXISTS teacher_courses (
    id VARCHAR(36) PRIMARY KEY,
    teacher_id VARCHAR(36) NOT NULL,
    course_id VARCHAR(36) NOT NULL,
    assigned_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    status ENUM('active', 'inactive') DEFAULT 'active',
    FOREIGN KEY (teacher_id) REFERENCES teachers(id) ON DELETE CASCADE,
    FOREIGN KEY (course_id) REFERENCES courses(id) ON DELETE CASCADE,
    UNIQUE KEY unique_teacher_course (teacher_id, course_id)
);

-- Add missing indexes
CREATE INDEX IF NOT EXISTS idx_class_enrollments_student ON class_enrollments(student_id);
CREATE INDEX IF NOT EXISTS idx_class_enrollments_class ON class_enrollments(class_id);
CREATE INDEX IF NOT EXISTS idx_course_enrollments_student ON course_enrollments(student_id);
CREATE INDEX IF NOT EXISTS idx_course_enrollments_course ON course_enrollments(course_id);
CREATE INDEX IF NOT EXISTS idx_teacher_courses_teacher ON teacher_courses(teacher_id);
CREATE INDEX IF NOT EXISTS idx_teacher_courses_course ON teacher_courses(course_id);

-- Update existing tables if needed
ALTER TABLE students MODIFY COLUMN gender ENUM('Male', 'Female', 'Other') DEFAULT 'Other';
ALTER TABLE students MODIFY COLUMN gpa DECIMAL(3,2) DEFAULT 0.00;

-- Insert sample data for testing
INSERT IGNORE INTO classes (id, class_name, year, department, status) VALUES
('cls1', 'CS-Year2', '2024', 'Computer Science', 'active'),
('cls2', 'MATH-Year2', '2024', 'Mathematics', 'active'),
('cls3', 'CS-Year3', '2024', 'Computer Science', 'active');

-- Insert sample class enrollments
INSERT IGNORE INTO class_enrollments (id, class_id, student_id, status) VALUES
('enr1', 'cls1', '1', 'enrolled'),
('enr2', 'cls1', '2', 'enrolled'),
('enr3', 'cls2', '1', 'enrolled'),
('enr4', 'cls3', '2', 'enrolled');
