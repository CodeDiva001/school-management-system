import { NextRequest, NextResponse } from 'next/server'
import { executeQuery } from '@/lib/database'

// POST enroll student in course
export async function POST(request: NextRequest) {
  try {
    const { studentId, courseId } = await request.json()
    
    // Validate required fields
    if (!studentId || !courseId) {
      return NextResponse.json(
        { success: false, error: 'Student ID and Course ID are required' },
        { status: 400 }
      )
    }
    
    // Check if student is already enrolled
    const existingEnrollment = await executeQuery(
      'SELECT id FROM course_enrollments WHERE student_id = ? AND course_id = ?',
      [studentId, courseId]
    )
    
    if (existingEnrollment.length > 0) {
      return NextResponse.json(
        { success: false, error: 'Student is already enrolled in this course' },
        { status: 400 }
      )
    }
    
    // Enroll student in course
    const result = await executeQuery(
      'INSERT INTO course_enrollments (id, course_id, student_id, status) VALUES (?, ?, ?, ?)',
      [
        Date.now().toString(),
        courseId,
        studentId,
        'enrolled'
      ]
    )
    
    return NextResponse.json({ success: true, data: result })
  } catch (error) {
    console.error('Error enrolling student:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to enroll student' },
      { status: 500 }
    )
  }
}

// DELETE unenroll student from course
export async function DELETE(request: NextRequest) {
  try {
    const { studentId, courseId } = await request.json()
    
    if (!studentId || !courseId) {
      return NextResponse.json(
        { success: false, error: 'Student ID and Course ID are required' },
        { status: 400 }
      )
    }
    
    const result = await executeQuery(
      'DELETE FROM course_enrollments WHERE student_id = ? AND course_id = ?',
      [studentId, courseId]
    )
    
    return NextResponse.json({ success: true, data: result })
  } catch (error) {
    console.error('Error unenrolling student:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to unenroll student' },
      { status: 500 }
    )
  }
}
