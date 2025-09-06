import { NextRequest, NextResponse } from 'next/server'
import { executeQuery } from '@/lib/database'

// PUT update grade
export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const gradeId = params.id
    const gradeData = await request.json()
    
    // Validate required fields
    if (!gradeData.studentId || !gradeData.courseId || !gradeData.type || 
        gradeData.score === undefined || gradeData.maxScore === undefined) {
      return NextResponse.json(
        { success: false, error: 'All grade fields are required' },
        { status: 400 }
      )
    }
    
    // Check if grade exists
    const existingGrade = await executeQuery(
      'SELECT id FROM grades WHERE id = ?',
      [gradeId]
    )
    
    if (existingGrade.length === 0) {
      return NextResponse.json(
        { success: false, error: 'Grade not found' },
        { status: 404 }
      )
    }
    
    // Check if grade type already exists for this student in this course (excluding current grade)
    const duplicateGrade = await executeQuery(
      'SELECT id FROM grades WHERE student_id = ? AND course_id = ? AND type = ? AND id != ?',
      [gradeData.studentId, gradeData.courseId, gradeData.type, gradeId]
    )
    
    if (duplicateGrade.length > 0) {
      return NextResponse.json(
        { success: false, error: 'Grade type already exists for this student in this course' },
        { status: 400 }
      )
    }
    
    // Update grade
    await executeQuery(
      'UPDATE grades SET type = ?, score = ?, max_score = ?, status = ? WHERE id = ?',
      [
        gradeData.type,
        gradeData.score,
        gradeData.maxScore,
        gradeData.status,
        gradeId
      ]
    )
    
    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Error updating grade:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to update grade' },
      { status: 500 }
    )
  }
}

// DELETE grade
export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const gradeId = params.id
    
    // Check if grade exists
    const existingGrade = await executeQuery(
      'SELECT id FROM grades WHERE id = ?',
      [gradeId]
    )
    
    if (existingGrade.length === 0) {
      return NextResponse.json(
        { success: false, error: 'Grade not found' },
        { status: 404 }
      )
    }
    
    // Delete grade
    await executeQuery(
      'DELETE FROM grades WHERE id = ?',
      [gradeId]
    )
    
    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Error deleting grade:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to delete grade' },
      { status: 500 }
    )
  }
}
