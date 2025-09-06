import { NextRequest, NextResponse } from 'next/server'
import { executeQuery } from '@/lib/database'

// PUT update student
export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const studentData = await request.json()
    const studentId = params.id
    
    // Validate required fields
    if (!studentData.name || !studentData.studentId) {
      return NextResponse.json(
        { success: false, error: 'Name and Student ID are required' },
        { status: 400 }
      )
    }
    
    // Update user record
    const userResult = await executeQuery(
      'UPDATE users SET name = ?, email = ? WHERE id = (SELECT user_id FROM students WHERE id = ?)',
      [studentData.name, studentData.contactInfo, studentId]
    )
    
    // Update student record
    const studentResult = await executeQuery(
      'UPDATE students SET student_id = ?, gender = ?, date_of_birth = ?, contact_info = ?, enrollment_year = ?, gpa = ? WHERE id = ?',
      [
        studentData.studentId,
        studentData.gender || 'Other',
        studentData.dateOfBirth || null,
        studentData.contactInfo || `${studentData.studentId}@school.edu`,
        studentData.enrollmentYear || new Date().getFullYear().toString(),
        studentData.gpa || 0.00,
        studentId
      ]
    )
    
    return NextResponse.json({ success: true, data: { userResult, studentResult } })
  } catch (error) {
    console.error('Error updating student:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to update student' },
      { status: 500 }
    )
  }
}

// DELETE student (soft delete)
export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const studentId = params.id
    
    // Soft delete by updating user status
    const result = await executeQuery(
      'UPDATE users SET status = "inactive" WHERE id = (SELECT user_id FROM students WHERE id = ?)',
      [studentId]
    )
    
    return NextResponse.json({ success: true, data: result })
  } catch (error) {
    console.error('Error deleting student:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to delete student' },
      { status: 500 }
    )
  }
}
