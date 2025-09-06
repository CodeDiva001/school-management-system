import { z } from "zod"

// Data Schemas with Validation
export const StudentSchema = z.object({
  id: z.string(),
  name: z.string().min(2, "Name must be at least 2 characters"),
  studentId: z.string().min(3, "Student ID must be at least 3 characters"),
  gender: z.enum(["Male", "Female", "Other"]),
  dateOfBirth: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Invalid date format"),
  contactInfo: z.string().email("Invalid email format"),
  enrollmentYear: z.string().regex(/^\d{4}$/, "Invalid year format"),
  classes: z.array(z.string()),
  gpa: z.number().min(0).max(4),
  academicStatus: z.enum(["Active", "Suspended", "Graduated", "Withdrawn"]).default("Active"),
  attendance: z.number().min(0).max(100).default(100),
  createdAt: z.date(),
  updatedAt: z.date(),
})

export const TeacherSchema = z.object({
  id: z.string(),
  name: z.string().min(2, "Name must be at least 2 characters"),
  teacherId: z.string().min(3, "Teacher ID must be at least 3 characters"),
  contactInfo: z.string().email("Invalid email format"),
  department: z.string().min(2, "Department must be at least 2 characters"),
  courses: z.array(z.string()),
  qualifications: z.array(z.string()).optional(),
  experience: z.number().min(0).optional(),
  status: z.enum(["Active", "On Leave", "Retired"]).default("Active"),
  createdAt: z.date(),
  updatedAt: z.date(),
})

export const CourseSchema = z.object({
  id: z.string(),
  courseCode: z.string().min(3, "Course code must be at least 3 characters"),
  courseName: z.string().min(5, "Course name must be at least 5 characters"),
  description: z.string().min(10, "Description must be at least 10 characters"),
  credits: z.number().min(1).max(6, "Credits must be between 1 and 6"),
  department: z.string().min(2, "Department must be at least 2 characters"),
  instructor: z.string(),
  students: z.array(z.string()),
  maxStudents: z.number().min(1).default(30),
  status: z.enum(["Active", "Inactive", "Archived"]).default("Active"),
  createdAt: z.date(),
  updatedAt: z.date(),
})

export const GradeSchema = z.object({
  id: z.string(),
  studentId: z.string(),
  courseId: z.string(),
  type: z.enum(["Assignment", "Quiz", "Test", "Midterm", "Final", "Project", "Participation"]),
  score: z.number().min(0),
  maxScore: z.number().min(1),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Invalid date format"),
  status: z.enum(["draft", "final"]),
  weight: z.number().min(0).max(1).default(1),
  createdAt: z.date(),
  updatedAt: z.date(),
})

// Type definitions
export type Student = z.infer<typeof StudentSchema>
export type Teacher = z.infer<typeof TeacherSchema>
export type Course = z.infer<typeof CourseSchema>
export type Grade = z.infer<typeof GradeSchema>

// Data Manager Class
export class DataManager {
  private static instance: DataManager
  private data: {
    students: Student[]
    teachers: Teacher[]
    courses: Course[]
    grades: Grade[]
  }

  private constructor() {
    this.data = {
      students: [],
      teachers: [],
      courses: [],
      grades: [],
    }
    this.loadData()
  }

  public static getInstance(): DataManager {
    if (!DataManager.instance) {
      DataManager.instance = new DataManager()
    }
    return DataManager.instance
  }

  // Data Loading
  private loadData() {
    if (typeof window === "undefined") return

    try {
      this.data.students = this.loadFromStorage("students", StudentSchema)
      this.data.teachers = this.loadFromStorage("teachers", TeacherSchema)
      this.data.courses = this.loadFromStorage("courses", CourseSchema)
      this.data.grades = this.loadFromStorage("grades", GradeSchema)
    } catch (error) {
      console.error("Error loading data:", error)
      this.initializeSampleData()
    }
  }

  private loadFromStorage<T>(key: string, schema: z.ZodSchema<T>): T[] {
    try {
      const stored = localStorage.getItem(key)
      if (!stored) return []
      
      const parsed = JSON.parse(stored)
      if (Array.isArray(parsed)) {
        return parsed.map(item => schema.parse(item))
      }
      return []
    } catch (error) {
      console.error(`Error loading ${key}:`, error)
      return []
    }
  }

  // Data Saving
  private saveData() {
    if (typeof window === "undefined") return

    try {
      localStorage.setItem("students", JSON.stringify(this.data.students))
      localStorage.setItem("teachers", JSON.stringify(this.data.teachers))
      localStorage.setItem("courses", JSON.stringify(this.data.courses))
      localStorage.setItem("grades", JSON.stringify(this.data.grades))
    } catch (error) {
      console.error("Error saving data:", error)
    }
  }

  // Initialize Sample Data
  private initializeSampleData() {
    const now = new Date()
    
    this.data.students = [
      {
        id: "1",
        name: "John Smith",
        studentId: "ST001",
        gender: "Male",
        dateOfBirth: "2002-05-15",
        contactInfo: "john.smith@email.com",
        enrollmentYear: "2024",
        classes: ["CS-Year2", "MATH-Year2"],
        gpa: 3.7,
        academicStatus: "Active" as const,
        attendance: 95,
        createdAt: now,
        updatedAt: now,
      },
      {
        id: "2",
        name: "Emily Johnson",
        studentId: "ST002",
        gender: "Female",
        dateOfBirth: "2001-08-22",
        contactInfo: "emily.johnson@email.com",
        enrollmentYear: "2024",
        classes: ["CS-Year3", "MATH-Year3"],
        gpa: 3.9,
        academicStatus: "Active" as const,
        attendance: 98,
        createdAt: now,
        updatedAt: now,
      },
      {
        id: "3",
        name: "Michael Davis",
        studentId: "ST003",
        gender: "Male",
        dateOfBirth: "2002-01-10",
        contactInfo: "michael.davis@email.com",
        enrollmentYear: "2024",
        classes: ["CS-Year2"],
        gpa: 3.5,
        academicStatus: "Active" as const,
        attendance: 87,
        createdAt: now,
        updatedAt: now,
      },
    ]

    this.data.teachers = [
      {
        id: "1",
        name: "Dr. Sarah Johnson",
        teacherId: "T001",
        contactInfo: "sarah.johnson@school.edu",
        department: "Computer Science",
        courses: ["CS101", "CS201"],
        qualifications: ["Ph.D. Computer Science", "M.S. Software Engineering"],
        experience: 8,
        status: "Active" as const,
        createdAt: now,
        updatedAt: now,
      },
      {
        id: "2",
        name: "Prof. Michael Brown",
        teacherId: "T002",
        contactInfo: "michael.brown@school.edu",
        department: "Mathematics",
        courses: ["MATH101", "MATH201"],
        qualifications: ["Ph.D. Mathematics", "M.S. Applied Mathematics"],
        experience: 12,
        status: "Active" as const,
        createdAt: now,
        updatedAt: now,
      },
    ]

    this.data.courses = [
      {
        id: "1",
        courseCode: "CS101",
        courseName: "Introduction to Programming",
        description: "Basic programming concepts and algorithms using Python",
        credits: 3,
        department: "Computer Science",
        instructor: "Dr. Sarah Johnson",
        students: ["1", "2", "3"],
        maxStudents: 30,
        status: "Active",
        createdAt: now,
        updatedAt: now,
      },
      {
        id: "2",
        courseCode: "CS201",
        courseName: "Data Structures",
        description: "Advanced data structures and algorithms",
        credits: 4,
        department: "Computer Science",
        instructor: "Dr. Sarah Johnson",
        students: ["2", "3"],
        maxStudents: 25,
        status: "Active",
        createdAt: now,
        updatedAt: now,
      },
      {
        id: "3",
        courseCode: "MATH101",
        courseName: "Calculus I",
        description: "Differential and integral calculus",
        credits: 4,
        department: "Mathematics",
        instructor: "Prof. Michael Brown",
        students: ["1", "2"],
        maxStudents: 35,
        status: "Active",
        createdAt: now,
        updatedAt: now,
      },
    ]

    this.data.grades = [
      {
        id: "1",
        studentId: "1",
        courseId: "1",
        type: "Test",
        score: 92,
        maxScore: 100,
        date: "2024-01-15",
        status: "final",
        weight: 0.3,
        createdAt: now,
        updatedAt: now,
      },
      {
        id: "2",
        studentId: "2",
        courseId: "1",
        type: "Test",
        score: 88,
        maxScore: 100,
        date: "2024-01-15",
        status: "final",
        weight: 0.3,
        createdAt: now,
        updatedAt: now,
      },
      {
        id: "3",
        studentId: "1",
        courseId: "3",
        type: "Quiz",
        score: 85,
        maxScore: 100,
        date: "2024-01-20",
        status: "draft",
        weight: 0.2,
        createdAt: now,
        updatedAt: now,
      },
    ]

    this.saveData()
  }

  // Getters
  public getStudents(): Student[] {
    return [...this.data.students]
  }

  public getTeachers(): Teacher[] {
    return [...this.data.teachers]
  }

  public getCourses(): Course[] {
    return [...this.data.courses]
  }

  public getGrades(): Grade[] {
    return [...this.data.grades]
  }

  // CRUD Operations
  public addStudent(student: Omit<Student, "id" | "createdAt" | "updatedAt">): Student {
    const newStudent: Student = {
      ...student,
      id: Date.now().toString(),
      createdAt: new Date(),
      updatedAt: new Date(),
    }
    
    this.data.students.push(newStudent)
    this.saveData()
    return newStudent
  }

  public updateStudent(id: string, updates: Partial<Student>): Student | null {
    const index = this.data.students.findIndex(s => s.id === id)
    if (index === -1) return null
    
    this.data.students[index] = {
      ...this.data.students[index],
      ...updates,
      updatedAt: new Date(),
    }
    
    this.saveData()
    return this.data.students[index]
  }

  public deleteStudent(id: string): boolean {
    const index = this.data.students.findIndex(s => s.id === id)
    if (index === -1) return false
    
    this.data.students.splice(index, 1)
    
    // Remove related data
    this.data.grades = this.data.grades.filter(g => g.studentId !== id)
    
    // Remove from courses
    this.data.courses = this.data.courses.map(course => ({
      ...course,
      students: course.students.filter(studentId => studentId !== id)
    }))
    
    this.saveData()
    return true
  }

  public addTeacher(teacher: Omit<Teacher, "id" | "createdAt" | "updatedAt">): Teacher {
    const newTeacher: Teacher = {
      ...teacher,
      id: Date.now().toString(),
      createdAt: new Date(),
      updatedAt: new Date(),
    }
    
    this.data.teachers.push(newTeacher)
    this.saveData()
    return newTeacher
  }

  public updateTeacher(id: string, updates: Partial<Teacher>): Teacher | null {
    const index = this.data.teachers.findIndex(t => t.id === id)
    if (index === -1) return null
    
    this.data.teachers[index] = {
      ...this.data.teachers[index],
      ...updates,
      updatedAt: new Date(),
    }
    
    this.saveData()
    return this.data.teachers[index]
  }

  public deleteTeacher(id: string): boolean {
    const index = this.data.teachers.findIndex(t => t.id === id)
    if (index === -1) return false
    
    this.data.teachers.splice(index, 1)
    
    // Update courses to remove this instructor
    this.data.courses = this.data.courses.map(course => 
      course.instructor === this.data.teachers[index]?.name 
        ? { ...course, instructor: "Unassigned" }
        : course
    )
    
    this.saveData()
    return true
  }

  public addCourse(course: Omit<Course, "id" | "createdAt" | "updatedAt">): Course {
    const newCourse: Course = {
      ...course,
      id: Date.now().toString(),
      createdAt: new Date(),
      updatedAt: new Date(),
    }
    
    this.data.courses.push(newCourse)
    this.saveData()
    return newCourse
  }

  public updateCourse(id: string, updates: Partial<Course>): Course | null {
    const index = this.data.courses.findIndex(c => c.id === id)
    if (index === -1) return null
    
    this.data.courses[index] = {
      ...this.data.courses[index],
      ...updates,
      updatedAt: new Date(),
    }
    
    this.saveData()
    return this.data.courses[index]
  }

  public deleteCourse(id: string): boolean {
    const index = this.data.courses.findIndex(c => c.id === id)
    if (index === -1) return false
    
    this.data.courses.splice(index, 1)
    
    // Remove related data
    this.data.grades = this.data.grades.filter(g => g.courseId !== id)
    
    this.saveData()
    return true
  }

  public addGrade(grade: Omit<Grade, "id" | "createdAt" | "updatedAt">): Grade {
    const newGrade: Grade = {
      ...grade,
      id: Date.now().toString(),
      createdAt: new Date(),
      updatedAt: new Date(),
    }
    
    this.data.grades.push(newGrade)
    this.saveData()
    return newGrade
  }

  public updateGrade(id: string, updates: Partial<Grade>): Grade | null {
    const index = this.data.grades.findIndex(g => g.id === id)
    if (index === -1) return null
    
    this.data.grades[index] = {
      ...this.data.grades[index],
      ...updates,
      updatedAt: new Date(),
    }
    
    this.saveData()
    return this.data.grades[index]
  }

  public deleteGrade(id: string): boolean {
    const index = this.data.grades.findIndex(g => g.id === id)
    if (index === -1) return false
    
    this.data.grades.splice(index, 1)
    this.saveData()
    return true
  }

  // Advanced Queries
  public getStudentGrades(studentId: string, courseId?: string): Grade[] {
    let grades = this.data.grades.filter(g => g.studentId === studentId)
    if (courseId) {
      grades = grades.filter(g => g.courseId === courseId)
    }
    return grades
  }

  public getCourseGrades(courseId: string): Grade[] {
    return this.data.grades.filter(g => g.courseId === courseId)
  }

  public getStudentCourses(studentId: string): Course[] {
    return this.data.courses.filter(c => c.students.includes(studentId))
  }

  public getTeacherCourses(teacherId: string): Course[] {
    const teacher = this.data.teachers.find(t => t.id === teacherId)
    if (!teacher) return []
    
    return this.data.courses.filter(c => c.instructor === teacher.name)
  }

  public calculateStudentGPA(studentId: string): number {
    const grades = this.getStudentGrades(studentId)
    if (grades.length === 0) return 0
    
    const courseGrades = new Map<string, number>()
    
    grades.forEach(grade => {
      const percentage = (grade.score / grade.maxScore) * 100
      const existing = courseGrades.get(grade.courseId) || 0
      courseGrades.set(grade.courseId, Math.max(existing, percentage))
    })
    
    const totalPercentage = Array.from(courseGrades.values()).reduce((sum, pct) => sum + pct, 0)
    const averagePercentage = totalPercentage / courseGrades.size
    
    // Convert percentage to GPA (4.0 scale)
    if (averagePercentage >= 93) return 4.0
    if (averagePercentage >= 90) return 3.7
    if (averagePercentage >= 87) return 3.3
    if (averagePercentage >= 83) return 3.0
    if (averagePercentage >= 80) return 2.7
    if (averagePercentage >= 77) return 2.3
    if (averagePercentage >= 73) return 2.0
    if (averagePercentage >= 70) return 1.7
    if (averagePercentage >= 67) return 1.3
    if (averagePercentage >= 63) return 1.0
    if (averagePercentage >= 60) return 0.7
    return 0.0
  }

  // Analytics
  public getClassPerformance(courseId: string): {
    averageGrade: number
    passingRate: number
    gradeDistribution: Record<string, number>
    totalStudents: number
  } {
    const grades = this.getCourseGrades(courseId)
    const course = this.data.courses.find(c => c.id === courseId)
    
    if (!course || grades.length === 0) {
      return {
        averageGrade: 0,
        passingRate: 0,
        gradeDistribution: {},
        totalStudents: course?.students.length || 0,
      }
    }
    
    const studentGrades = new Map<string, number[]>()
    
    grades.forEach(grade => {
      const percentage = (grade.score / grade.maxScore) * 100
      const existing = studentGrades.get(grade.studentId) || []
      existing.push(percentage)
      studentGrades.set(grade.studentId, existing)
    })
    
    const studentAverages = Array.from(studentGrades.values()).map(grades => 
      grades.reduce((sum, grade) => sum + grade, 0) / grades.length
    )
    
    const averageGrade = Math.round(
      studentAverages.reduce((sum, avg) => sum + avg, 0) / studentAverages.length
    )
    
    const passingRate = Math.round(
      (studentAverages.filter(avg => avg >= 70).length / studentAverages.length) * 100
    )
    
    const gradeDistribution = {
      "A (90-100%)": studentAverages.filter(avg => avg >= 90).length,
      "B (80-89%)": studentAverages.filter(avg => avg >= 80 && avg < 90).length,
      "C (70-79%)": studentAverages.filter(avg => avg >= 70 && avg < 80).length,
      "D (60-69%)": studentAverages.filter(avg => avg >= 60 && avg < 70).length,
      "F (Below 60%)": studentAverages.filter(avg => avg < 60).length,
    }
    
    return {
      averageGrade,
      passingRate,
      gradeDistribution,
      totalStudents: course.students.length,
    }
  }

  public getDepartmentStats(): Record<string, {
    studentCount: number
    teacherCount: number
    courseCount: number
    averageGPA: number
  }> {
    const departments = new Set([
      ...this.data.students.map(s => s.classes[0]?.split('-')[1]).filter(Boolean),
      ...this.data.teachers.map(t => t.department),
      ...this.data.courses.map(c => c.department),
    ])
    
    const stats: Record<string, any> = {}
    
    departments.forEach(dept => {
      if (!dept) return
      
      const students = this.data.students.filter(s => 
        s.classes.some(cls => cls.includes(dept))
      )
      const teachers = this.data.teachers.filter(t => t.department === dept)
      const courses = this.data.courses.filter(c => c.department === dept)
      
      const studentGPAs = students.map(s => this.calculateStudentGPA(s.id))
      const averageGPA = studentGPAs.length > 0 
        ? studentGPAs.reduce((sum, gpa) => sum + gpa, 0) / studentGPAs.length
        : 0
      
      stats[dept] = {
        studentCount: students.length,
        teacherCount: teachers.length,
        courseCount: courses.length,
        averageGPA: Math.round(averageGPA * 100) / 100,
      }
    })
    
    return stats
  }

  // Export/Import
  public exportData(): string {
    return JSON.stringify(this.data, null, 2)
  }

  public importData(data: string): boolean {
    try {
      const parsed = JSON.parse(data)
      // Validate the structure
      if (parsed.students && parsed.teachers && parsed.courses && parsed.grades) {
        this.data = parsed
        this.saveData()
        return true
      }
      return false
    } catch (error) {
      console.error("Error importing data:", error)
      return false
    }
  }
}

// Export singleton instance
export const dataManager = DataManager.getInstance()
