import { NextResponse } from 'next/server'
import { executeQuery } from '@/lib/database'

export async function GET() {
  try {
    // Test basic connection
    const result = await executeQuery('SELECT 1 as test')
    console.log('Database test result:', result)
    
    // Check if tables exist
    const tables = await executeQuery('SHOW TABLES')
    console.log('Available tables:', tables)
    
    // Check students table structure
    const studentColumns = await executeQuery('DESCRIBE students')
    console.log('Students table structure:', studentColumns)
    
    return NextResponse.json({ 
      success: true, 
      message: 'Database connection successful',
      testResult: result,
      tables: tables,
      studentColumns: studentColumns
    })
  } catch (error) {
    console.error('Database test error:', error)
    return NextResponse.json(
      { 
        success: false, 
        error: error.message,
        stack: error.stack 
      },
      { status: 500 }
    )
  }
}
