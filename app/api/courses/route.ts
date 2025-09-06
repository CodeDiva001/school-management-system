import { NextRequest, NextResponse } from 'next/server'
import { executeQuery } from '@/lib/database'

// GET all courses
export async function GET() {
  try {
    const courses = await executeQuery(`
      SELECT 
        c.id,
        c.course_code,
        c.course_name,
        c.description,
        c.credits,
        c.department,
        c.instructor_id,
        c.status,
        t.teacher_id,
        u.name as instructor_name
      FROM courses c
      LEFT JOIN teachers t ON c.instructor_id = t.id
      LEFT JOIN users u ON t.user_id = u.id
      WHERE c.status = "active"
    `)
    
    // Map the database fields to frontend expected format and get enrolled students
    const mappedCourses = await Promise.all(courses.map(async (course: any) => {
      // Get enrolled students for this course
      const enrolledStudents = await executeQuery(`
        SELECT student_id FROM course_enrollments 
        WHERE course_id = ? AND status = 'enrolled'
      `, [course.id])
      
      return {
        id: course.id,
        courseCode: course.course_code,
        courseName: course.course_name,
        description: course.description,
        credits: course.credits,
        department: course.department,
        instructor: course.instructor_name || 'Unassigned',
        instructorId: course.instructor_id,
        students: enrolledStudents.map((s: any) => s.student_id),
        status: course.status
      }
    }))
    
    return NextResponse.json({ success: true, data: mappedCourses })
  } catch (error) {
    console.error('Error fetching courses:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch courses' },
      { status: 500 }
    )
  }
}

// POST create new course
export async function POST(request: NextRequest) {
  try {
    const courseData = await request.json()
    
    // Validate required fields
    if (!courseData.courseCode || !courseData.courseName || !courseData.department) {
      return NextResponse.json(
        { success: false, error: 'Course code, name, and department are required' },
        { status: 400 }
      )
    }
    
    // For now, we'll set instructor_id to NULL since we need to handle instructor lookup
    const result = await executeQuery(
      'INSERT INTO courses (id, course_code, course_name, description, credits, department, instructor_id, status) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
      [
        courseData.id || Date.now().toString(),
        courseData.courseCode,
        courseData.courseName,
        courseData.description || '',
        courseData.credits || 3,
        courseData.department,
        null, // instructor_id - will need to be updated later
        'active'
      ]
    )
    
    return NextResponse.json({ success: true, data: result })
  } catch (error) {
    console.error('Error creating course:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to create course' },
      { status: 500 }
    )
  }
}
