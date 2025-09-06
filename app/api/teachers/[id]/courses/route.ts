import { NextRequest, NextResponse } from 'next/server'
import { executeQuery } from '@/lib/database'

// GET all courses for a specific teacher
export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const teacherId = params.id
    
    if (!teacherId) {
      return NextResponse.json(
        { success: false, error: 'Teacher ID is required' },
        { status: 400 }
      )
    }
    
    // Get all courses the teacher is assigned to teach with student information
    const assignedCourses = await executeQuery(`
      SELECT 
        c.id,
        c.course_code,
        c.course_name,
        c.description,
        c.credits,
        c.department,
        c.status,
        tc.assigned_date,
        tc.status as assignment_status
      FROM teacher_courses tc
      JOIN courses c ON tc.course_id = c.id
      WHERE tc.teacher_id = ? AND tc.status = 'active' AND c.status = 'active'
      ORDER BY c.course_name
    `, [teacherId])
    
    // Get students enrolled in each course
    const coursesWithStudents = await Promise.all(
      assignedCourses.map(async (course: any) => {
        const enrolledStudents = await executeQuery(`
          SELECT 
            s.id,
            s.student_id,
            u.name,
            ce.enrollment_date,
            ce.status as enrollment_status
          FROM course_enrollments ce
          JOIN students s ON ce.student_id = s.id
          JOIN users u ON s.user_id = u.id
          WHERE ce.course_id = ? AND ce.status = 'enrolled'
          ORDER BY u.name
        `, [course.id])
        
        return {
          ...course,
          students: enrolledStudents.map((student: any) => ({
            id: student.id,
            name: student.name,
            studentId: student.student_id,
            grades: [] // Will be populated separately if needed
          }))
        }
      })
    )
    
    return NextResponse.json({ 
      success: true, 
      data: coursesWithStudents 
    })
  } catch (error) {
    console.error('Error fetching teacher courses:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch teacher courses' },
      { status: 500 }
    )
  }
}
