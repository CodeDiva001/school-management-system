import { NextRequest, NextResponse } from 'next/server'
import { executeQuery } from '@/lib/database'

// GET all students
export async function GET() {
  try {
    // Join with users table to get student information
    const students = await executeQuery(`
      SELECT 
        s.id,
        s.student_id,
        s.gender,
        s.date_of_birth,
        s.contact_info,
        s.enrollment_year,
        s.gpa,
        u.name,
        u.email,
        u.status
      FROM students s 
      JOIN users u ON s.user_id = u.id 
      WHERE u.status = "active"
    `)
    
    // Map the database fields to frontend expected format and get enrolled courses
    const mappedStudents = await Promise.all(students.map(async (student: any) => {
      // Get enrolled courses for this student
      const enrolledCourses = await executeQuery(`
        SELECT course_id FROM course_enrollments 
        WHERE student_id = ? AND status = 'enrolled'
      `, [student.id])
      
      return {
        id: student.id,
        name: student.name,
        studentId: student.student_id,
        gender: student.gender,
        dateOfBirth: student.date_of_birth,
        contactInfo: student.contact_info,
        enrollmentYear: student.enrollment_year,
        gpa: student.gpa,
        courses: enrolledCourses.map((c: any) => c.course_id),
        email: student.email
      }
    }))
    
    return NextResponse.json({ success: true, data: mappedStudents })
  } catch (error) {
    console.error('Error fetching students:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch students' },
      { status: 500 }
    )
  }
}

// POST create new student
export async function POST(request: NextRequest) {
  try {
    const studentData = await request.json()
    
    // Validate required fields
    if (!studentData.name || !studentData.studentId) {
      return NextResponse.json(
        { success: false, error: 'Name and Student ID are required' },
        { status: 400 }
      )
    }
    
    // First create a user record
    const userId = studentData.id || Date.now().toString()
    const userResult = await executeQuery(
      'INSERT INTO users (id, username, password_hash, role, name, email, status) VALUES (?, ?, ?, ?, ?, ?, ?)',
      [
        userId,
        studentData.studentId.toLowerCase(), // username
        'password123', // default password hash
        'student',
        studentData.name,
        studentData.contactInfo || `${studentData.studentId}@school.edu`,
        'active'
      ]
    )
    
    // Then create the student record
    const studentResult = await executeQuery(
      'INSERT INTO students (id, user_id, student_id, gender, date_of_birth, contact_info, enrollment_year, gpa) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
      [
        studentData.id || Date.now().toString(),
        userId,
        studentData.studentId,
        studentData.gender || 'Other',
        studentData.dateOfBirth || null,
        studentData.contactInfo || `${studentData.studentId}@school.edu`,
        studentData.enrollmentYear || new Date().getFullYear().toString(),
        studentData.gpa || 0.00
      ]
    )
    
    return NextResponse.json({ success: true, data: { userId, studentId: studentData.id } })
  } catch (error) {
    console.error('Error creating student:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to create student' },
      { status: 500 }
    )
  }
}
