import { NextRequest, NextResponse } from 'next/server'
import { executeQuery } from '@/lib/database'

// GET all grades for a specific course
export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const courseId = params.id
    
    if (!courseId) {
      return NextResponse.json(
        { success: false, error: 'Course ID is required' },
        { status: 400 }
      )
    }
    
    // Get all grades for this course with student information
    const grades = await executeQuery(`
      SELECT 
        g.id,
        g.student_id,
        g.course_id,
        g.type,
        g.score,
        g.max_score,
        g.date,
        g.status,
        s.student_id as student_code,
        u.name as student_name
      FROM grades g
      JOIN students s ON g.student_id = s.id
      JOIN users u ON s.user_id = u.id
      WHERE g.course_id = ?
      ORDER BY u.name, g.type
    `, [courseId])
    
    // Transform the data to match the frontend expected format
    const transformedGrades = grades.map((grade: any) => ({
      id: grade.id,
      studentId: grade.student_id,
      courseId: grade.course_id,
      type: grade.type,
      score: parseFloat(grade.score),
      maxScore: parseFloat(grade.max_score),
      date: grade.date,
      status: grade.status,
      studentCode: grade.student_code,
      studentName: grade.student_name
    }))
    
    return NextResponse.json({ 
      success: true, 
      data: transformedGrades 
    })
  } catch (error) {
    console.error('Error fetching course grades:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch course grades' },
      { status: 500 }
    )
  }
}
