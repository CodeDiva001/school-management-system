import { NextRequest, NextResponse } from 'next/server'
import { executeQuery } from '@/lib/database'

// GET all classes with enrollment counts
export async function GET() {
  try {
    const classes = await executeQuery(`
      SELECT 
        c.id,
        c.class_name,
        c.year,
        c.department,
        c.status,
        COUNT(ce.student_id) as student_count
      FROM classes c
      LEFT JOIN class_enrollments ce ON c.id = ce.class_id AND ce.status = 'enrolled'
      WHERE c.status = "active"
      GROUP BY c.id
    `)
    
    // Map the database fields to frontend expected format
    const mappedClasses = classes.map((cls: any) => ({
      id: cls.id,
      className: cls.class_name,
      year: cls.year,
      department: cls.department,
      status: cls.status,
      students: [], // Will be populated separately if needed
      studentCount: cls.student_count
    }))
    
    return NextResponse.json({ success: true, data: mappedClasses })
  } catch (error) {
    console.error('Error fetching classes:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch classes' },
      { status: 500 }
    )
  }
}

// POST create new class
export async function POST(request: NextRequest) {
  try {
    const classData = await request.json()
    
    // Validate required fields
    if (!classData.className || !classData.year || !classData.department) {
      return NextResponse.json(
        { success: false, error: 'Class name, year, and department are required' },
        { status: 400 }
      )
    }
    
    const result = await executeQuery(
      'INSERT INTO classes (id, class_name, year, department, status) VALUES (?, ?, ?, ?, ?)',
      [
        classData.id || Date.now().toString(),
        classData.className,
        classData.year,
        classData.department,
        'active'
      ]
    )
    
    return NextResponse.json({ success: true, data: result })
  } catch (error) {
    console.error('Error creating class:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to create class' },
      { status: 500 }
    )
  }
}
