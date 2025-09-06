import { NextRequest, NextResponse } from 'next/server'
import { executeQuery } from '@/lib/database'

// PUT update course
export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const courseData = await request.json()
    
    // First, get the teacher ID from the instructor name
    let instructorId = null
    if (courseData.instructor && courseData.instructor !== 'Unassigned') {
      const teacherResult = await executeQuery(`
        SELECT t.id FROM teachers t 
        JOIN users u ON t.user_id = u.id 
        WHERE u.name = ?
      `, [courseData.instructor])
      
      if (teacherResult.length > 0) {
        instructorId = teacherResult[0].id
      }
    }
    
    // Update the course
    await executeQuery(
      'UPDATE courses SET course_code = ?, course_name = ?, description = ?, credits = ?, department = ?, instructor_id = ? WHERE id = ?',
      [
        courseData.courseCode,
        courseData.courseName,
        courseData.description,
        courseData.credits,
        courseData.department,
        instructorId,
        params.id
      ]
    )
    
    // Update teacher_courses table
    if (instructorId) {
      // Remove existing assignment
      await executeQuery(
        'DELETE FROM teacher_courses WHERE course_id = ?',
        [params.id]
      )
      
      // Add new assignment
      await executeQuery(
        'INSERT INTO teacher_courses (id, teacher_id, course_id, assigned_date, status) VALUES (?, ?, ?, NOW(), ?)',
        [Date.now().toString(), instructorId, params.id, 'active']
      )
    }
    
    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Error updating course:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to update course' },
      { status: 500 }
    )
  }
}

// DELETE course (soft delete by setting status to inactive)
export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    await executeQuery(
      'UPDATE courses SET status = "inactive" WHERE id = ?',
      [params.id]
    )
    
    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Error deleting course:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to delete course' },
      { status: 500 }
    )
  }
}
