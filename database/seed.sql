-- Seed data for School Management System
USE school_management;

-- Insert sample users (password: 'password123' - in production, use proper hashing)
INSERT INTO users (id, username, password_hash, role, name, email, status) VALUES
('u1', 'admin', 'password123', 'admin', 'Admin User', 'admin@school.edu', 'active'),
('u2', 'sarah.johnson', 'password123', 'teacher', 'Dr. Sarah Johnson', 'sarah.johnson@school.edu', 'active'),
('u3', 'michael.brown', 'password123', 'teacher', 'Prof. Michael Brown', 'michael.brown@school.edu', 'active'),
('u4', 'john.smith', 'password123', 'student', 'John Smith', 'john.smith@email.com', 'active'),
('u5', 'emily.johnson', 'password123', 'student', 'Emily Johnson', 'emily.johnson@email.com', 'active');

-- Insert sample teachers
INSERT INTO teachers (id, user_id, teacher_id, department, contact_info) VALUES
('t1', 'u2', 'T001', 'Computer Science', 'sarah.johnson@school.edu'),
('t2', 'u3', 'T002', 'Mathematics', 'michael.brown@school.edu');

-- Insert sample students
INSERT INTO students (id, user_id, student_id, gender, date_of_birth, contact_info, enrollment_year, gpa) VALUES
('s1', 'u4', 'ST001', 'Male', '2002-05-15', 'john.smith@email.com', '2023', 3.5),
('s2', 'u5', 'ST002', 'Female', '2001-08-22', 'emily.johnson@email.com', '2022', 3.8);

-- Insert sample courses
INSERT INTO courses (id, course_code, course_name, description, credits, department, instructor_id, status) VALUES
('c1', 'CS101', 'Introduction to Programming', 'Basic programming concepts and algorithms', 3, 'Computer Science', 't1', 'active'),
('c2', 'MATH101', 'Calculus I', 'Differential and integral calculus', 4, 'Mathematics', 't2', 'active');

-- Insert sample classes
INSERT INTO classes (id, class_name, year, department, status) VALUES
('cl1', 'CS-Year2', 'Year 2', 'Computer Science', 'active'),
('cl2', 'MATH-Year2', 'Year 2', 'Mathematics', 'active');

-- Insert sample enrollments
INSERT INTO class_enrollments (id, class_id, student_id, status) VALUES
('ce1', 'cl1', 's1', 'enrolled'),
('ce2', 'cl1', 's2', 'enrolled'),
('ce3', 'cl2', 's1', 'enrolled');

INSERT INTO course_enrollments (id, course_id, student_id, status) VALUES
('cse1', 'c1', 's1', 'enrolled'),
('cse2', 'c1', 's2', 'enrolled'),
('cse3', 'c2', 's1', 'enrolled');

-- Insert sample grades
INSERT INTO grades (id, student_id, course_id, type, score, max_score, date, status) VALUES
('g1', 's1', 'c1', 'Test 1', 85.0, 100.0, '2024-01-15', 'final'),
('g2', 's2', 'c1', 'Test 1', 92.0, 100.0, '2024-01-15', 'final'),
('g3', 's1', 'c2', 'Assignment 1', 78.0, 100.0, '2024-01-20', 'final');

-- Insert sample notifications
INSERT INTO notifications (id, title, message, category, priority, target_audience, created_by) VALUES
('n1', 'Welcome to New Semester', 'Welcome back students! Classes begin next week.', 'administrative', 'medium', 'all', 'u1'),
('n2', 'Library Hours Extended', 'Library will be open until 10 PM during exam week.', 'administrative', 'low', 'all', 'u1');

-- Insert sample calendar events
INSERT INTO calendar_events (id, title, description, date, start_time, end_time, location, target_audience, created_by) VALUES
('e1', 'Faculty Meeting', 'Monthly faculty meeting', '2024-02-01', '14:00:00', '15:00:00', 'Conference Room A', 'teachers', 'u1'),
('e2', 'Student Orientation', 'New student orientation day', '2024-02-05', '09:00:00', '16:00:00', 'Main Hall', 'students', 'u1');
