import { NextRequest, NextResponse } from 'next/server'
import { executeQuery } from '@/lib/database'

// GET all teachers
export async function GET() {
  try {
    // Join with users table to get teacher information
    const teachers = await executeQuery(`
      SELECT 
        t.id,
        t.teacher_id,
        t.department,
        t.contact_info,
        u.name,
        u.email,
        u.status
      FROM teachers t 
      JOIN users u ON t.user_id = u.id 
      WHERE u.status = "active"
    `)
    
    // Map the database fields to frontend expected format and get assigned courses
    const mappedTeachers = await Promise.all(teachers.map(async (teacher: any) => {
      // Get assigned courses for this teacher
      const assignedCourses = await executeQuery(`
        SELECT course_id FROM teacher_courses 
        WHERE teacher_id = ? AND status = 'active'
      `, [teacher.id])
      
      return {
        id: teacher.id,
        name: teacher.name,
        teacherId: teacher.teacher_id,
        contactInfo: teacher.contact_info,
        department: teacher.department,
        courses: assignedCourses.map((c: any) => c.course_id),
        email: teacher.email
      }
    }))
    
    return NextResponse.json({ success: true, data: mappedTeachers })
  } catch (error) {
    console.error('Error fetching teachers:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch teachers' },
      { status: 500 }
    )
  }
}

// POST create new teacher
export async function POST(request: NextRequest) {
  try {
    const teacherData = await request.json()
    console.log('Received teacher data:', teacherData)
    
    // Validate required fields
    if (!teacherData.name || !teacherData.teacherId || !teacherData.contactInfo || !teacherData.department) {
      console.error('Missing required fields:', { 
        name: !!teacherData.name, 
        teacherId: !!teacherData.teacherId, 
        contactInfo: !!teacherData.contactInfo, 
        department: !!teacherData.department 
      })
      return NextResponse.json(
        { success: false, error: 'Missing required fields' },
        { status: 400 }
      )
    }
    
    // First create a user record
    const userId = teacherData.id || Date.now().toString()
    const userResult = await executeQuery(
      'INSERT INTO users (id, username, password_hash, role, name, email, status) VALUES (?, ?, ?, ?, ?, ?, ?)',
      [
        userId,
        teacherData.teacherId.toLowerCase(), // username
        'password123', // default password hash
        'teacher',
        teacherData.name,
        teacherData.contactInfo,
        'active'
      ]
    )
    
    // Then create the teacher record
    const teacherResult = await executeQuery(
      'INSERT INTO teachers (id, user_id, teacher_id, department, contact_info) VALUES (?, ?, ?, ?, ?)',
      [
        teacherData.id || Date.now().toString(),
        userId,
        teacherData.teacherId,
        teacherData.department,
        teacherData.contactInfo
      ]
    )
    
    console.log('Teacher created successfully:', { userResult, teacherResult })
    return NextResponse.json({ success: true, data: { userId, teacherId: teacherData.id } })
  } catch (error: any) {
    console.error('Error creating teacher:', error)
    console.error('Error details:', {
      message: error.message,
      code: error.code,
      sqlState: error.sqlState,
      sqlMessage: error.sqlMessage
    })
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to create teacher',
        details: error.message,
        code: error.code
      },
      { status: 500 }
    )
  }
}
