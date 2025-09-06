import { NextRequest, NextResponse } from 'next/server'
import { executeQuery } from '@/lib/database'

export async function POST(request: NextRequest) {
  try {
    const { username, password } = await request.json()

    if (!username || !password) {
      return NextResponse.json(
        { success: false, message: 'Username and password are required' },
        { status: 400 }
      )
    }

    // Query the database for the user
    const users = await executeQuery(
      'SELECT * FROM users WHERE username = ? AND status = "active"',
      [username]
    )

    if (users.length === 0) {
      return NextResponse.json(
        { success: false, message: 'Invalid username or password' },
        { status: 401 }
      )
    }

    const user = users[0]

    // Check if the provided password matches the stored password_hash
    // For now, we're using plain text passwords. In production, use proper password hashing (bcrypt)
    if (password === user.password_hash) {
      // Return user data without password
      const { password_hash, ...userData } = user
      return NextResponse.json({
        success: true,
        user: userData,
        message: 'Login successful'
      })
    } else {
      return NextResponse.json(
        { success: false, message: 'Invalid username or password' },
        { status: 401 }
      )
    }

  } catch (error) {
    console.error('Login error:', error)
    return NextResponse.json(
      { success: false, message: 'Internal server error' },
      { status: 500 }
    )
  }
}
