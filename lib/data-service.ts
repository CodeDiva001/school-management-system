import { executeQuery, executeTransaction } from './database'

// Student operations
export async function createStudent(studentData: any) {
  try {
    const result = await executeQuery(
      'INSERT INTO students (id, name, student_id, gender, date_of_birth, contact_info, enrollment_year, department, status) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)',
      [
        studentData.id,
        studentData.name,
        studentData.studentId,
        studentData.gender,
        studentData.dateOfBirth,
        studentData.contactInfo,
        studentData.enrollmentYear,
        'General',
        'active'
      ]
    )
    return { success: true, data: result }
  } catch (error) {
    console.error('Error creating student:', error)
    return { success: false, error: error.message }
  }
}

export async function getAllStudents() {
  try {
    const students = await executeQuery('SELECT * FROM students WHERE status = "active"')
    return { success: true, data: students }
  } catch (error) {
    console.error('Error fetching students:', error)
    return { success: false, error: error.message }
  }
}

export async function updateStudent(studentId: string, studentData: any) {
  try {
    await executeQuery(
      'UPDATE students SET name = ?, student_id = ?, gender = ?, date_of_birth = ?, contact_info = ?, enrollment_year = ? WHERE id = ?',
      [
        studentData.name,
        studentData.studentId,
        studentData.gender,
        studentData.dateOfBirth,
        studentData.contactInfo,
        studentData.enrollmentYear,
        studentId
      ]
    )
    return { success: true }
  } catch (error) {
    console.error('Error updating student:', error)
    return { success: false, error: error.message }
  }
}

export async function deleteStudent(studentId: string) {
  try {
    await executeQuery('UPDATE students SET status = "inactive" WHERE id = ?', [studentId])
    return { success: true }
  } catch (error) {
    console.error('Error deleting student:', error)
    return { success: false, error: error.message }
  }
}

// Teacher operations
export async function createTeacher(teacherData: any) {
  try {
    const result = await executeQuery(
      'INSERT INTO teachers (id, name, teacher_id, contact_info, department, hire_date, status) VALUES (?, ?, ?, ?, ?, ?, ?)',
      [
        teacherData.id,
        teacherData.name,
        teacherData.teacherId,
        teacherData.contactInfo,
        teacherData.department,
        new Date().getFullYear().toString(),
        'active'
      ]
    )
    return { success: true, data: result }
  } catch (error) {
    console.error('Error creating teacher:', error)
    return { success: false, error: error.message }
  }
}

export async function getAllTeachers() {
  try {
    const teachers = await executeQuery('SELECT * FROM teachers WHERE status = "active"')
    return { success: true, data: teachers }
  } catch (error) {
    console.error('Error fetching teachers:', error)
    return { success: false, error: error.message }
  }
}

export async function updateTeacher(teacherId: string, teacherData: any) {
  try {
    await executeQuery(
      'UPDATE teachers SET name = ?, teacher_id = ?, contact_info = ?, department = ? WHERE id = ?',
      [
        teacherData.name,
        teacherData.teacherId,
        teacherData.contactInfo,
        teacherData.department,
        teacherId
      ]
    )
    return { success: true }
  } catch (error) {
    console.error('Error updating teacher:', error)
    return { success: false, error: error.message }
  }
}

export async function deleteTeacher(teacherId: string) {
  try {
    await executeQuery('UPDATE teachers SET status = "inactive" WHERE id = ?', [teacherId])
    return { success: true }
  } catch (error) {
    console.error('Error deleting teacher:', error)
    return { success: false, error: error.message }
  }
}

// Course operations
export async function createCourse(courseData: any) {
  try {
    const result = await executeQuery(
      'INSERT INTO courses (id, course_code, course_name, description, credits, department, instructor, status) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
      [
        courseData.id,
        courseData.courseCode,
        courseData.courseName,
        courseData.description,
        courseData.credits,
        courseData.department,
        courseData.instructor,
        'active'
      ]
    )
    return { success: true, data: result }
  } catch (error) {
    console.error('Error creating course:', error)
    return { success: false, error: error.message }
  }
}

export async function getAllCourses() {
  try {
    const courses = await executeQuery('SELECT * FROM courses WHERE status = "active"')
    return { success: true, data: courses }
  } catch (error) {
    console.error('Error fetching courses:', error)
    return { success: false, error: error.message }
  }
}

export async function updateCourse(courseId: string, courseData: any) {
  try {
    await executeQuery(
      'UPDATE courses SET course_code = ?, course_name = ?, description = ?, credits = ?, department = ?, instructor = ? WHERE id = ?',
      [
        courseData.courseCode,
        courseData.courseName,
        courseData.description,
        courseData.credits,
        courseData.department,
        courseData.instructor,
        courseId
      ]
    )
    return { success: true }
  } catch (error) {
    console.error('Error updating course:', error)
    return { success: false, error: error.message }
  }
}

export async function deleteCourse(courseId: string) {
  try {
    await executeQuery('UPDATE courses SET status = "inactive" WHERE id = ?', [courseId])
    return { success: true }
  } catch (error) {
    console.error('Error deleting course:', error)
    return { success: false, error: error.message }
  }
}

// Grade operations
export async function createGrade(gradeData: any) {
  try {
    const result = await executeQuery(
      'INSERT INTO grades (id, student_id, course_id, grade_type, score, max_score, date, status) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
      [
        gradeData.id,
        gradeData.studentId,
        gradeData.courseId,
        gradeData.type,
        gradeData.score,
        gradeData.maxScore,
        gradeData.date,
        gradeData.status
      ]
    )
    return { success: true, data: result }
  } catch (error) {
    console.error('Error creating grade:', error)
    return { success: false, error: error.message }
  }
}

export async function getAllGrades() {
  try {
    const grades = await executeQuery('SELECT * FROM grades')
    return { success: true, data: grades }
  } catch (error) {
    console.error('Error fetching grades:', error)
    return { success: false, error: error.message }
  }
}

export async function updateGrade(gradeId: string, gradeData: any) {
  try {
    await executeQuery(
      'UPDATE grades SET grade_type = ?, score = ?, max_score = ?, status = ? WHERE id = ?',
      [
        gradeData.type,
        gradeData.score,
        gradeData.maxScore,
        gradeData.status,
        gradeId
      ]
    )
    return { success: true }
  } catch (error) {
    console.error('Error updating grade:', error)
    return { success: false, error: error.message }
  }
}

export async function deleteGrade(gradeId: string) {
  try {
    await executeQuery('DELETE FROM grades WHERE id = ?', [gradeId])
    return { success: true }
  } catch (error) {
    console.error('Error deleting grade:', error)
    return { success: false, error: error.message }
  }
}
