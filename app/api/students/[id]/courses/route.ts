import { NextRequest, NextResponse } from 'next/server'
import { executeQuery } from '@/lib/database'

// GET all courses for a specific student
export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const studentId = params.id
    
    if (!studentId) {
      return NextResponse.json(
        { success: false, error: 'Student ID is required' },
        { status: 400 }
      )
    }
    
    // Get all courses the student is enrolled in with course details and grades
    const enrolledCourses = await executeQuery(`
      SELECT 
        c.id,
        c.course_code,
        c.course_name,
        c.description,
        c.credits,
        c.department,
        CONCAT(u.name) as instructor_name,
        ce.status as enrollment_status,
        ce.enrollment_date
      FROM course_enrollments ce
      JOIN courses c ON ce.course_id = c.id
      LEFT JOIN teachers t ON c.instructor_id = t.id
      LEFT JOIN users u ON t.user_id = u.id
      WHERE ce.student_id = ? AND ce.status = 'enrolled'
      ORDER BY c.course_name
    `, [studentId])
    
    // Get grades for each course
    const coursesWithGrades = await Promise.all(
      enrolledCourses.map(async (course: any) => {
        const grades = await executeQuery(`
          SELECT 
            id,
            type,
            score,
            max_score,
            date,
            status
          FROM grades 
          WHERE student_id = ? AND course_id = ?
          ORDER BY date DESC
        `, [studentId, course.id])
        
        return {
          ...course,
          grades: grades.map((grade: any) => ({
            id: grade.id,
            type: grade.type,
            score: parseFloat(grade.score),
            maxScore: parseFloat(grade.max_score),
            date: grade.date,
            status: grade.status
          }))
        }
      })
    )
    
    return NextResponse.json({ 
      success: true, 
      data: coursesWithGrades 
    })
  } catch (error) {
    console.error('Error fetching student courses:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch student courses' },
      { status: 500 }
    )
  }
}
