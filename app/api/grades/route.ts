import { NextRequest, NextResponse } from 'next/server'
import { executeQuery } from '@/lib/database'

// POST create new grade
export async function POST(request: NextRequest) {
  try {
    const gradeData = await request.json()
    
    // Validate required fields
    if (!gradeData.studentId || !gradeData.courseId || !gradeData.type || 
        gradeData.score === undefined || gradeData.maxScore === undefined) {
      return NextResponse.json(
        { success: false, error: 'All grade fields are required' },
        { status: 400 }
      )
    }
    
    // Check if grade type already exists for this student in this course
    const existingGrade = await executeQuery(
      'SELECT id FROM grades WHERE student_id = ? AND course_id = ? AND type = ?',
      [gradeData.studentId, gradeData.courseId, gradeData.type]
    )
    
    if (existingGrade.length > 0) {
      return NextResponse.json(
        { success: false, error: 'Grade type already exists for this student in this course' },
        { status: 400 }
      )
    }
    
    // Create new grade
    const gradeId = Date.now().toString()
    const result = await executeQuery(
      'INSERT INTO grades (id, student_id, course_id, type, score, max_score, date, status) VALUES (?, ?, ?, ?, ?, ?, CURDATE(), ?)',
      [
        gradeId,
        gradeData.studentId,
        gradeData.courseId,
        gradeData.type,
        gradeData.score,
        gradeData.maxScore,
        gradeData.status || 'draft'
      ]
    )
    
    return NextResponse.json({ 
      success: true, 
      data: { 
        id: gradeId,
        ...gradeData,
        date: new Date().toISOString().split('T')[0]
      }
    })
  } catch (error) {
    console.error('Error creating grade:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to create grade' },
      { status: 500 }
    )
  }
}

// GET all grades (optional - for admin purposes)
export async function GET() {
  try {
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
        u.name as student_name,
        c.course_code,
        c.course_name
      FROM grades g
      JOIN students s ON g.student_id = s.id
      JOIN users u ON s.user_id = u.id
      JOIN courses c ON g.course_id = c.id
      ORDER BY g.date DESC
    `)
    
    return NextResponse.json({ 
      success: true, 
      data: grades.map((grade: any) => ({
        id: grade.id,
        studentId: grade.student_id,
        courseId: grade.course_id,
        type: grade.type,
        score: parseFloat(grade.score),
        maxScore: parseFloat(grade.max_score),
        date: grade.date,
        status: grade.status,
        studentCode: grade.student_code,
        studentName: grade.student_name,
        courseCode: grade.course_code,
        courseName: grade.course_name
      }))
    })
  } catch (error) {
    console.error('Error fetching grades:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch grades' },
      { status: 500 }
    )
  }
}
