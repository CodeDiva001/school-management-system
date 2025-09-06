import { executeQuery, executeTransaction } from './database';
import { v4 as uuidv4 } from 'uuid';

// Database interfaces
export interface User {
  id: string;
  username: string;
  password_hash: string;
  role: 'admin' | 'teacher' | 'student';
  name: string;
  email: string;
  status: 'active' | 'inactive' | 'suspended';
  created_at: Date;
  updated_at: Date;
}

export interface Student {
  id: string;
  user_id: string;
  student_id: string;
  gender: 'Male' | 'Female' | 'Other';
  date_of_birth: Date | null;
  contact_info: string | null;
  enrollment_year: string;
  gpa: number;
  created_at: Date;
  updated_at: Date;
}

export interface Teacher {
  id: string;
  user_id: string;
  teacher_id: string;
  department: string;
  contact_info: string | null;
  created_at: Date;
  updated_at: Date;
}

export interface Course {
  id: string;
  course_code: string;
  course_name: string;
  description: string | null;
  credits: number;
  department: string;
  instructor_id: string | null;
  status: 'active' | 'completed' | 'archived';
  created_at: Date;
  updated_at: Date;
}

export interface Grade {
  id: string;
  student_id: string;
  course_id: string;
  type: string;
  score: number;
  max_score: number;
  date: Date;
  status: 'draft' | 'final';
  created_at: Date;
  updated_at: Date;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  category: 'administrative' | 'academic' | 'general';
  priority: 'low' | 'medium' | 'high';
  target_audience: 'all' | 'students' | 'teachers' | 'admins';
  created_by: string | null;
  read_by: string[];
  created_at: Date;
}

export interface CalendarEvent {
  id: string;
  title: string;
  description: string | null;
  date: Date;
  start_time: string | null;
  end_time: string | null;
  location: string | null;
  target_audience: 'all' | 'students' | 'teachers' | 'admins';
  created_by: string;
  created_at: Date;
}

export class MySQLDataManager {
  // User management
  async createUser(userData: Omit<User, 'id' | 'created_at' | 'updated_at'>): Promise<User> {
    const id = uuidv4();
    const query = `
      INSERT INTO users (id, username, password_hash, role, name, email, status)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `;
    await executeQuery(query, [id, userData.username, userData.password_hash, userData.role, userData.name, userData.email, userData.status]);
    
    const [user] = await executeQuery<User>('SELECT * FROM users WHERE id = ?', [id]);
    return user[0];
  }

  async getUserByUsername(username: string): Promise<User | null> {
    const [user] = await executeQuery<User>('SELECT * FROM users WHERE username = ?', [username]);
    return user || null;
  }

  async getUserById(id: string): Promise<User | null> {
    const [user] = await executeQuery<User>('SELECT * FROM users WHERE id = ?', [id]);
    return user || null;
  }

  // Student management
  async createStudent(studentData: Omit<Student, 'id' | 'created_at' | 'updated_at'>): Promise<Student> {
    const id = uuidv4();
    const query = `
      INSERT INTO students (id, user_id, student_id, gender, date_of_birth, contact_info, enrollment_year, gpa)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `;
    await executeQuery(query, [id, studentData.user_id, studentData.student_id, studentData.gender, studentData.date_of_birth, studentData.contact_info, studentData.enrollment_year, studentData.gpa]);
    
    const [student] = await executeQuery<Student>('SELECT * FROM students WHERE id = ?', [id]);
    return student[0];
  }

  async getAllStudents(): Promise<Student[]> {
    return await executeQuery<Student>('SELECT * FROM students ORDER BY created_at DESC');
  }

  async getStudentById(id: string): Promise<Student | null> {
    const [student] = await executeQuery<Student>('SELECT * FROM students WHERE id = ?', [id]);
    return student || null;
  }

  async updateStudent(id: string, updates: Partial<Student>): Promise<Student> {
    const fields = Object.keys(updates).map(key => `${key} = ?`).join(', ');
    const values = Object.values(updates);
    const query = `UPDATE students SET ${fields}, updated_at = CURRENT_TIMESTAMP WHERE id = ?`;
    
    await executeQuery(query, [...values, id]);
    const [student] = await executeQuery<Student>('SELECT * FROM students WHERE id = ?', [id]);
    return student[0];
  }

  async deleteStudent(id: string): Promise<void> {
    await executeQuery('DELETE FROM students WHERE id = ?', [id]);
  }

  // Teacher management
  async createTeacher(teacherData: Omit<Teacher, 'id' | 'created_at' | 'updated_at'>): Promise<Teacher> {
    const id = uuidv4();
    const query = `
      INSERT INTO teachers (id, user_id, teacher_id, department, contact_info)
      VALUES (?, ?, ?, ?, ?)
    `;
    await executeQuery(query, [id, teacherData.user_id, teacherData.teacher_id, teacherData.department, teacherData.contact_info]);
    
    const [teacher] = await executeQuery<Teacher>('SELECT * FROM teachers WHERE id = ?', [id]);
    return teacher[0];
  }

  async getAllTeachers(): Promise<Teacher[]> {
    return await executeQuery<Teacher>('SELECT * FROM teachers ORDER BY created_at DESC');
  }

  async getTeacherById(id: string): Promise<Teacher | null> {
    const [teacher] = await executeQuery<Teacher>('SELECT * FROM teachers WHERE id = ?', [id]);
    return teacher || null;
  }

  async updateTeacher(id: string, updates: Partial<Teacher>): Promise<Teacher> {
    const fields = Object.keys(updates).map(key => `${key} = ?`).join(', ');
    const values = Object.values(updates);
    const query = `UPDATE teachers SET ${fields}, updated_at = CURRENT_TIMESTAMP WHERE id = ?`;
    
    await executeQuery(query, [...values, id]);
    const [teacher] = await executeQuery<Teacher>('SELECT * FROM teachers WHERE id = ?', [id]);
    return teacher[0];
  }

  async deleteTeacher(id: string): Promise<void> {
    await executeQuery('DELETE FROM teachers WHERE id = ?', [id]);
  }

  // Course management
  async createCourse(courseData: Omit<Course, 'id' | 'created_at' | 'updated_at'>): Promise<Course> {
    const id = uuidv4();
    const query = `
      INSERT INTO courses (id, course_code, course_name, description, credits, department, instructor_id, status)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `;
    await executeQuery(query, [id, courseData.course_code, courseData.course_name, courseData.description, courseData.credits, courseData.department, courseData.instructor_id, courseData.status]);
    
    const [course] = await executeQuery<Course>('SELECT * FROM courses WHERE id = ?', [id]);
    return course[0];
  }

  async getAllCourses(): Promise<Course[]> {
    return await executeQuery<Course>('SELECT * FROM courses ORDER BY created_at DESC');
  }

  async getCourseById(id: string): Promise<Course | null> {
    const [course] = await executeQuery<Course>('SELECT * FROM courses WHERE id = ?', [id]);
    return course || null;
  }

  async updateCourse(id: string, updates: Partial<Course>): Promise<Course> {
    const fields = Object.keys(updates).map(key => `${key} = ?`).join(', ');
    const values = Object.values(updates);
    const query = `UPDATE courses SET ${fields}, updated_at = CURRENT_TIMESTAMP WHERE id = ?`;
    
    await executeQuery(query, [...values, id]);
    const [course] = await executeQuery<Course>('SELECT * FROM courses WHERE id = ?', [id]);
    return course[0];
  }

  async deleteCourse(id: string): Promise<void> {
    await executeQuery('DELETE FROM courses WHERE id = ?', [id]);
  }

  // Grade management
  async createGrade(gradeData: Omit<Grade, 'id' | 'created_at' | 'updated_at'>): Promise<Grade> {
    const id = uuidv4();
    const query = `
      INSERT INTO grades (id, student_id, course_id, type, score, max_score, date, status)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `;
    await executeQuery(query, [id, gradeData.student_id, gradeData.course_id, gradeData.type, gradeData.score, gradeData.max_score, gradeData.date, gradeData.status]);
    
    const [grade] = await executeQuery<Grade>('SELECT * FROM grades WHERE id = ?', [id]);
    return grade[0];
  }

  async getGradesByStudent(studentId: string): Promise<Grade[]> {
    return await executeQuery<Grade>('SELECT * FROM grades WHERE student_id = ? ORDER BY date DESC', [studentId]);
  }

  async getGradesByCourse(courseId: string): Promise<Grade[]> {
    return await executeQuery<Grade>('SELECT * FROM grades WHERE course_id = ? ORDER BY date DESC', [courseId]);
  }

  async updateGrade(id: string, updates: Partial<Grade>): Promise<Grade> {
    const fields = Object.keys(updates).map(key => `${key} = ?`).join(', ');
    const values = Object.values(updates);
    const query = `UPDATE grades SET ${fields}, updated_at = CURRENT_TIMESTAMP WHERE id = ?`;
    
    await executeQuery(query, [...values, id]);
    const [grade] = await executeQuery<Grade>('SELECT * FROM grades WHERE id = ?', [id]);
    return grade[0];
  }

  async deleteGrade(id: string): Promise<void> {
    await executeQuery('DELETE FROM grades WHERE id = ?', [id]);
  }

  // Notification management
  async createNotification(notificationData: Omit<Notification, 'id' | 'created_at'>): Promise<Notification> {
    const id = uuidv4();
    const query = `
      INSERT INTO notifications (id, title, message, category, priority, target_audience, created_by, read_by)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `;
    await executeQuery(query, [id, notificationData.title, notificationData.message, notificationData.category, notificationData.priority, notificationData.target_audience, notificationData.created_by, JSON.stringify(notificationData.read_by)]);
    
    const [notification] = await executeQuery<Notification>('SELECT * FROM notifications WHERE id = ?', [id]);
    return notification[0];
  }

  async getNotificationsByAudience(audience: string): Promise<Notification[]> {
    return await executeQuery<Notification>('SELECT * FROM notifications WHERE target_audience IN (?, ?) ORDER BY created_at DESC', [audience, 'all']);
  }

  // Calendar event management
  async createCalendarEvent(eventData: Omit<CalendarEvent, 'id' | 'created_at'>): Promise<CalendarEvent> {
    const id = uuidv4();
    const query = `
      INSERT INTO calendar_events (id, title, description, date, start_time, end_time, location, target_audience, created_by)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;
    await executeQuery(query, [id, eventData.title, eventData.description, eventData.date, eventData.start_time, eventData.end_time, eventData.location, eventData.target_audience, eventData.created_by]);
    
    const [event] = await executeQuery<CalendarEvent>('SELECT * FROM calendar_events WHERE id = ?', [id]);
    return event[0];
  }

  async getCalendarEventsByDate(date: Date, audience: string): Promise<CalendarEvent[]> {
    return await executeQuery<CalendarEvent>('SELECT * FROM calendar_events WHERE date = ? AND target_audience IN (?, ?) ORDER BY start_time ASC', [date, audience, 'all']);
  }

  // Utility methods
  async getStudentWithUser(studentId: string): Promise<(Student & { user: User }) | null> {
    const query = `
      SELECT s.*, u.* FROM students s
      JOIN users u ON s.user_id = u.id
      WHERE s.id = ?
    `;
    const [result] = await executeQuery(query, [studentId]);
    return result || null;
  }

  async getTeacherWithUser(teacherId: string): Promise<(Teacher & { user: User }) | null> {
    const query = `
      SELECT t.*, u.* FROM teachers t
      JOIN users u ON t.user_id = u.id
      WHERE t.id = ?
    `;
    const [result] = await executeQuery(query, [teacherId]);
    return result || null;
  }

  async getCourseWithInstructor(courseId: string): Promise<(Course & { instructor: Teacher & { user: User } }) | null> {
    const query = `
      SELECT c.*, t.*, u.* FROM courses c
      LEFT JOIN teachers t ON c.instructor_id = t.id
      LEFT JOIN users u ON t.user_id = u.id
      WHERE c.id = ?
    `;
    const [result] = await executeQuery(query, [courseId]);
    return result || null;
  }
}
