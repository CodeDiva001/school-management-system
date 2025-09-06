import { NextRequest, NextResponse } from 'next/server'
import { executeQuery } from '@/lib/database'

// POST enroll student in class
export async function POST(request: NextRequest) {
  try {
    const { studentId, classId } = await request.json()
    
    // Validate required fields
    if (!studentId || !classId) {
      return NextResponse.json(
        { success: false, error: 'Student ID and Class ID are required' },
        { status: 400 }
      )
    }
    
    // Check if student is already enrolled
    const existingEnrollment = await executeQuery(
      'SELECT id FROM class_enrollments WHERE student_id = ? AND class_id = ?',
      [studentId, classId]
    )
    
    if (existingEnrollment.length > 0) {
      return NextResponse.json(
        { success: false, error: 'Student is already enrolled in this class' },
        { status: 400 }
      )
    }
    
    // Enroll student in class
    const result = await executeQuery(
      'INSERT INTO class_enrollments (id, class_id, student_id, status) VALUES (?, ?, ?, ?)',
      [
        Date.now().toString(),
        classId,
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

// DELETE unenroll student from class
export async function DELETE(request: NextRequest) {
  try {
    const { studentId, classId } = await request.json()
    
    if (!studentId || !classId) {
      return NextResponse.json(
        { success: false, error: 'Student ID and Class ID are required' },
        { status: 400 }
      )
    }
    
    const result = await executeQuery(
      'DELETE FROM class_enrollments WHERE student_id = ? AND class_id = ?',
      [studentId, classId]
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
