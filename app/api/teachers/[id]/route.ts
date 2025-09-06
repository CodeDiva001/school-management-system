import { NextRequest, NextResponse } from 'next/server'
import { executeQuery } from '@/lib/database'

// PUT update teacher
export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const teacherData = await request.json()
    const teacherId = params.id
    
    // Validate required fields
    if (!teacherData.name || !teacherData.teacherId || !teacherData.contactInfo || !teacherData.department) {
      return NextResponse.json(
        { success: false, error: 'Name, Teacher ID, Contact Info, and Department are required' },
        { status: 400 }
      )
    }
    
    // Update user record
    const userResult = await executeQuery(
      'UPDATE users SET name = ?, email = ? WHERE id = (SELECT user_id FROM teachers WHERE id = ?)',
      [teacherData.name, teacherData.contactInfo, teacherId]
    )
    
    // Update teacher record
    const teacherResult = await executeQuery(
      'UPDATE teachers SET teacher_id = ?, department = ?, contact_info = ? WHERE id = ?',
      [
        teacherData.teacherId,
        teacherData.department,
        teacherData.contactInfo,
        teacherId
      ]
    )
    
    return NextResponse.json({ success: true, data: { userResult, teacherResult } })
  } catch (error) {
    console.error('Error updating teacher:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to update teacher' },
      { status: 500 }
    )
  }
}

// DELETE teacher (soft delete)
export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const teacherId = params.id
    
    // Soft delete by updating user status
    const result = await executeQuery(
      'UPDATE users SET status = "inactive" WHERE id = (SELECT user_id FROM teachers WHERE id = ?)',
      [teacherId]
    )
    
    return NextResponse.json({ success: true, data: result })
  } catch (error) {
    console.error('Error deleting teacher:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to delete teacher' },
      { status: 500 }
    )
  }
}
