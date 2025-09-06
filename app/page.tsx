"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarFooter,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarInset,
  SidebarRail,
  SidebarSeparator,
  SidebarTrigger,
} from "@/components/ui/sidebar"
import { LayoutDashboard, Users as UsersIcon, GraduationCap, BookOpen, FileText, Settings } from "lucide-react"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { useAuth } from "@/contexts/auth-context"
import { AdminDashboard } from "@/components/admin-dashboard"
import { TeacherDashboard } from "@/components/teacher-dashboard"
import { StudentDashboard } from "@/components/student-dashboard"

// Types
interface UserCredentials {
  id: string
  username: string
  password: string
  role: "admin" | "teacher" | "student"
  name: string
  isDefaultPassword: boolean
}

interface Student {
  id: string
  name: string
  studentId: string
  gender: string
  dateOfBirth: string
  contactInfo: string
  enrollmentYear: string
  classes: string[]
  gpa: number
}

interface Teacher {
  id: string
  name: string
  teacherId: string
  contactInfo: string
  department: string
  courses: string[]
}

interface Course {
  id: string
  courseCode: string
  courseName: string
  description: string
  credits: number
  department: string
  instructor: string
  students: string[]
}

interface Grade {
  id: string
  studentId: string
  courseId: string
  type: string
  score: number
  maxScore: number
  date: string
  status: "draft" | "final"
}

export default function Home() {
  const { user, login, logout } = useAuth()
  const [loginForm, setLoginForm] = useState({
    username: "",
    password: "",
    role: "",
  })

  // Data states
  const [students, setStudents] = useState<Student[]>([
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
    },
  ])

  const [teachers, setTeachers] = useState<Teacher[]>([
    {
      id: "1",
      name: "Dr. Sarah Johnson",
      teacherId: "T001",
      contactInfo: "sarah.johnson@school.edu",
      department: "Computer Science",
      courses: ["CS101", "CS201"],
    },
    {
      id: "2",
      name: "Prof. Michael Brown",
      teacherId: "T002",
      contactInfo: "michael.brown@school.edu",
      department: "Mathematics",
      courses: ["MATH101", "MATH201"],
    },
  ])

  const [courses, setCourses] = useState<Course[]>([
    {
      id: "1",
      courseCode: "CS101",
      courseName: "Introduction to Programming",
      description: "Basic programming concepts and algorithms",
      credits: 3,
      department: "Computer Science",
      instructor: "Dr. Sarah Johnson",
      students: ["1", "2", "3"],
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
    },
  ])

  const [grades, setGrades] = useState<Grade[]>([
    {
      id: "1",
      studentId: "1",
      courseId: "1",
      type: "Test 1",
      score: 92,
      maxScore: 100,
      date: "2024-01-15",
      status: "final",
    },
    {
      id: "2",
      studentId: "2",
      courseId: "1",
      type: "Test 1",
      score: 88,
      maxScore: 100,
      date: "2024-01-15",
      status: "final",
    },
    {
      id: "3",
      studentId: "1",
      courseId: "3",
      type: "Quiz 2",
      score: 85,
      maxScore: 100,
      date: "2024-01-20",
      status: "draft",
    },
  ])

  // Initialize default credentials in localStorage if not present
  useEffect(() => {
    const initCredentials = (key: string, defaultCreds: UserCredentials[]) => {
      if (!localStorage.getItem(key)) {
        localStorage.setItem(key, JSON.stringify(defaultCreds))
      }
    }

    initCredentials("adminCredentials", [
      {
        id: "admin_default",
        username: "admin",
        password: "admin123",
        role: "admin",
        name: "System Administrator",
        isDefaultPassword: true,
      },
    ])

    initCredentials("teacherCredentials", [
      {
        id: "teacher_default",
        username: "teacher1",
        password: "teacher123",
        role: "teacher",
        name: "Dr. Sarah Johnson",
        isDefaultPassword: true,
      },
    ])

    initCredentials("studentCredentials", [
      {
        id: "student_default",
        username: "student1",
        password: "student123",
        role: "student",
        name: "John Smith",
        isDefaultPassword: true,
      },
    ])
  }, [])

  // Modal states
  const [showAddStudent, setShowAddStudent] = useState(false)
  const [showAddTeacher, setShowAddTeacher] = useState(false)
  const [showAddCourse, setShowAddCourse] = useState(false)
  const [showGradeEntry, setShowGradeEntry] = useState(false)
  const [showStudentGrades, setShowStudentGrades] = useState(false)
  const [showReports, setShowReports] = useState(false)
  const [selectedCourse, setSelectedCourse] = useState("")
  const [activeTab, setActiveTab] = useState("overview")
  const [showEnrollStudent, setShowEnrollStudent] = useState(false)
  const [enrollmentForm, setEnrollmentForm] = useState({
    studentId: "",
    courseIds: [] as string[],
  })

  const [selectedStudentReport, setSelectedStudentReport] = useState("")
  const [selectedCourseReport, setSelectedCourseReport] = useState("")
  const [reportData, setReportData] = useState<any>(null)
  const [showGradeSummary, setShowGradeSummary] = useState(false)

  // Form states
  const [newStudent, setNewStudent] = useState({
    name: "",
    studentId: "",
    gender: "",
    dateOfBirth: "",
    contactInfo: "",
    enrollmentYear: "",
  })

  const [newTeacher, setNewTeacher] = useState({
    name: "",
    teacherId: "",
    contactInfo: "",
    department: "",
  })

  const [newCourse, setNewCourse] = useState({
    courseCode: "",
    courseName: "",
    description: "",
    credits: "",
    department: "",
    instructor: "",
  })

  const [newGrade, setNewGrade] = useState({
    studentId: "",
    type: "",
    score: "",
    maxScore: "",
  })

  const [showAddAdmin, setShowAddAdmin] = useState(false)
  const [newAdmin, setNewAdmin] = useState({
    name: "",
    username: "",
    contactInfo: "",
  })

  const [editingTeacher, setEditingTeacher] = useState<Teacher | null>(null)
  const [showEditTeacher, setShowEditTeacher] = useState(false)

  const [editingStudent, setEditingStudent] = useState<Student | null>(null)
  const [showEditStudent, setShowEditStudent] = useState(false)

  const [editingCourse, setEditingCourse] = useState<Course | null>(null)
  const [showEditCourse, setShowEditCourse] = useState(false)

  // Password Management States
  const [showChangePasswordModal, setShowChangePasswordModal] = useState(false)
  const [changePasswordForm, setChangePasswordForm] = useState({
    oldPassword: "",
    newPassword: "",
    confirmNewPassword: "",
  })
  const [showAdminResetPasswordModal, setShowAdminResetPasswordModal] = useState(false)
  const [adminResetPasswordForm, setAdminResetPasswordForm] = useState({
    userRole: "",
    userId: "",
  })

  // Helpers for student context
  const getCurrentStudentId = () => {
    if (!user || user.role !== "student") return null
    const byName = students.find((s) => s.name === user.name)?.id
    return byName || user.id
  }

  const handleDownloadReport = () => {
    if (!user || user.role !== "student") return
    const sid = getCurrentStudentId()
    if (!sid) return

    const enrolled = courses.filter((c) => c.students.includes(sid))
    const lines: string[] = []
    lines.push("Course,Assessment,Score,MaxScore,Percentage,Date,Status")
    enrolled.forEach((course) => {
      const courseGrades = grades.filter((g) => g.courseId === course.id && g.studentId === sid)
      if (courseGrades.length === 0) {
        lines.push(`${course.courseCode} - ${course.courseName},-, -, -, -, -, -`)
      } else {
        courseGrades.forEach((g) => {
          const pct = Math.round((g.score / g.maxScore) * 100)
          lines.push(`${course.courseCode} - ${course.courseName},${g.type},${g.score},${g.maxScore},${pct}%,${g.date},${g.status}`)
        })
      }
    })
    const csv = lines.join("\n")
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `report-card-${user.username || "student"}.csv`
    a.click()
    URL.revokeObjectURL(url)
  }

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!loginForm.username || !loginForm.password) return

    try {
      const result = await login(loginForm.username, loginForm.password)
      
      if (result.success) {
        // Login successful, form will be cleared by the auth context
        setLoginForm({ username: "", password: "", role: "" })
      } else {
        alert(result.message)
      }
    } catch (error) {
      alert("Login failed. Please try again.")
    }
  }

  const handleLogout = () => {
    logout()
    setLoginForm({ username: "", password: "", role: "" })
  }

  const handleAddStudent = () => {
    if (newStudent.name && newStudent.studentId) {
      const student: Student = {
        id: Date.now().toString(),
        ...newStudent,
        classes: [],
        gpa: 0,
      }
      setStudents([...students, student])

      const studentCredentials: UserCredentials = {
        id: student.id,
        username: newStudent.studentId.toLowerCase(),
        password: `${newStudent.studentId.toLowerCase()}123`,
        role: "student",
        name: newStudent.name,
        isDefaultPassword: true,
      }

      const existingCredentials: UserCredentials[] = JSON.parse(localStorage.getItem("studentCredentials") || "[]")
      existingCredentials.push(studentCredentials)
      localStorage.setItem("studentCredentials", JSON.stringify(existingCredentials))

      alert(
        `Student account created! Login credentials:\nUsername: ${studentCredentials.username}\nPassword: ${studentCredentials.password}`,
      )

      setNewStudent({
        name: "",
        studentId: "",
        gender: "",
        dateOfBirth: "",
        contactInfo: "",
        enrollmentYear: "",
      })
      setShowAddStudent(false)
    }
  }

  const handleAddTeacher = () => {
    if (newTeacher.name && newTeacher.teacherId) {
      const teacher: Teacher = {
        id: Date.now().toString(),
        ...newTeacher,
        courses: [],
      }
      setTeachers([...teachers, teacher])

      const teacherCredentials: UserCredentials = {
        id: teacher.id,
        username: newTeacher.teacherId.toLowerCase(),
        password: `${newTeacher.teacherId.toLowerCase()}123`,
        role: "teacher",
        name: newTeacher.name,
        isDefaultPassword: true,
      }

      const existingCredentials: UserCredentials[] = JSON.parse(localStorage.getItem("teacherCredentials") || "[]")
      existingCredentials.push(teacherCredentials)
      localStorage.setItem("teacherCredentials", JSON.stringify(existingCredentials))

      alert(
        `Teacher account created! Login credentials:\nUsername: ${teacherCredentials.username}\nPassword: ${teacherCredentials.password}`,
      )

      setNewTeacher({
        name: "",
        teacherId: "",
        contactInfo: "",
        department: "",
      })
      setShowAddTeacher(false)
    }
  }

  const handleAddCourse = () => {
    if (newCourse.courseCode && newCourse.courseName) {
      const course: Course = {
        id: Date.now().toString(),
        ...newCourse,
        credits: Number.parseInt(newCourse.credits) || 0,
        students: [],
      }
      setCourses([...courses, course])
      setNewCourse({
        courseCode: "",
        courseName: "",
        description: "",
        credits: "",
        department: "",
        instructor: "",
      })
      setShowAddCourse(false)
    }
  }

  const handleAddGrade = (status: "draft" | "final") => {
    if (newGrade.studentId && selectedCourse && newGrade.type && newGrade.score && newGrade.maxScore) {
      const grade: Grade = {
        id: Date.now().toString(),
        studentId: newGrade.studentId,
        courseId: selectedCourse,
        type: newGrade.type,
        score: Number.parseInt(newGrade.score),
        maxScore: Number.parseInt(newGrade.maxScore),
        date: new Date().toISOString().split("T")[0],
        status,
      }
      setGrades([...grades, grade])
      setNewGrade({
        studentId: "",
        type: "",
        score: "",
        maxScore: "",
      })
      setShowGradeEntry(false)
    }
  }

  const deleteStudent = (id: string) => {
    setStudents(students.filter((s) => s.id !== id))
    // Also remove credentials
    let studentCredentials: UserCredentials[] = JSON.parse(localStorage.getItem("studentCredentials") || "[]")
    studentCredentials = studentCredentials.filter((cred) => cred.id !== id)
    localStorage.setItem("studentCredentials", JSON.stringify(studentCredentials))
  }

  const deleteTeacher = (id: string) => {
    setTeachers(teachers.filter((t) => t.id !== id))
    // Also remove credentials
    let teacherCredentials: UserCredentials[] = JSON.parse(localStorage.getItem("teacherCredentials") || "[]")
    teacherCredentials = teacherCredentials.filter((cred) => cred.id !== id)
    localStorage.setItem("teacherCredentials", JSON.stringify(teacherCredentials))
  }

  const deleteCourse = (id: string) => {
    setCourses(courses.filter((c) => c.id !== id))
  }

  const getStudentGrades = (studentId: string) => {
    return grades.filter((g) => g.studentId === studentId)
  }

  const getCourseGrades = (courseId: string) => {
    return grades.filter((g) => g.courseId === courseId)
  }

  const calculateStudentAverage = (studentId: string, courseId: string) => {
    const studentGrades = grades.filter((g) => g.studentId === studentId && g.courseId === courseId)
    if (studentGrades.length === 0) return 0
    const total = studentGrades.reduce((sum, grade) => sum + (grade.score / grade.maxScore) * 100, 0)
    return Math.round(total / studentGrades.length)
  }

  const handleEnrollStudent = () => {
    if (enrollmentForm.studentId && enrollmentForm.courseIds.length > 0) {
      // Update student's enrolled courses
      setStudents(
        students.map((student) => {
          if (student.id === enrollmentForm.studentId) {
            const newClasses = enrollmentForm.courseIds
              .map((courseId) => {
                const course = courses.find((c) => c.id === courseId)
                return course ? `${course.courseCode}-${course.department}` : ""
              })
              .filter(Boolean)

            return {
              ...student,
              classes: [...new Set([...student.classes, ...newClasses])],
            }
          }
          return student
        }),
      )

      // Update courses with enrolled students
      setCourses(
        courses.map((course) => {
          if (enrollmentForm.courseIds.includes(course.id)) {
            return {
              ...course,
              students: [...new Set([...course.students, enrollmentForm.studentId])],
            }
          }
          return course
        }),
      )

      setEnrollmentForm({ studentId: "", courseIds: [] })
      setShowEnrollStudent(false)
      alert("Student enrolled successfully!")
    }
  }

  const generateStudentReport = (studentId: string) => {
    if (!studentId) return

    const student = students.find((s) => s.id === studentId)
    if (!student) return

    const studentGrades = grades.filter((g) => g.studentId === studentId)
    const enrolledCourses = courses.filter((c) => c.students.includes(studentId))

    const coursePerformance = enrolledCourses.map((course) => {
      const courseGrades = studentGrades.filter((g) => g.courseId === course.id)
      const average =
        courseGrades.length > 0
          ? Math.round(
              courseGrades.reduce((sum, grade) => sum + (grade.score / grade.maxScore) * 100, 0) / courseGrades.length,
            )
          : 0

      return {
        courseId: course.id,
        courseName: course.courseName,
        courseCode: course.courseCode,
        average,
      }
    })

    setReportData({
      type: "student",
      title: `Student Report: ${student.name}`,
      description: `Comprehensive academic report for ${student.studentId}`,
      data: {
        ...student,
        enrolledCourses: enrolledCourses.length,
        totalGrades: studentGrades.length,
        coursePerformance,
      },
    })
  }

  const generateCourseReport = (courseId: string) => {
    if (!courseId) return

    const course = courses.find((c) => c.id === courseId)
    if (!course) return

    const courseGrades = grades.filter((g) => g.courseId === courseId)
    const enrolledStudents = course.students.length

    const studentPerformance = course.students.map((studentId) => {
      const student = students.find((s) => s.id === studentId)
      const studentGrades = courseGrades.filter((g) => g.studentId === studentId)
      const average =
        studentGrades.length > 0
          ? Math.round(
              studentGrades.reduce((sum, grade) => sum + (grade.score / grade.maxScore) * 100, 0) /
                studentGrades.length,
            )
          : 0

      return {
        studentId: student?.studentId || "",
        name: student?.name || "",
        average,
      }
    })

    const averageGrade =
      studentPerformance.length > 0
        ? Math.round(studentPerformance.reduce((sum, student) => sum + student.average, 0) / studentPerformance.length)
        : 0

    const passingRate =
      studentPerformance.length > 0
        ? Math.round((studentPerformance.filter((s) => s.average >= 70).length / studentPerformance.length) * 100)
        : 0

    setReportData({
      type: "course",
      title: `Course Report: ${course.courseName}`,
      description: `Performance analytics for ${course.courseCode}`,
      data: {
        ...course,
        enrolledStudents,
        averageGrade,
        passingRate,
        studentPerformance,
      },
    })
  }

  const handleAddAdmin = () => {
    if (newAdmin.name && newAdmin.username) {
      const adminCredentials: UserCredentials = {
        id: Date.now().toString(),
        username: newAdmin.username.toLowerCase(),
        password: `${newAdmin.username.toLowerCase()}123`,
        role: "admin",
        name: newAdmin.name,
        isDefaultPassword: true,
      }

      const existingCredentials: UserCredentials[] = JSON.parse(localStorage.getItem("adminCredentials") || "[]")
      existingCredentials.push(adminCredentials)
      localStorage.setItem("adminCredentials", JSON.stringify(existingCredentials))

      alert(
        `Admin account created! Login credentials:\nUsername: ${adminCredentials.username}\nPassword: ${adminCredentials.password}`,
      )

      setNewAdmin({
        name: "",
        username: "",
        contactInfo: "",
      })
      setShowAddAdmin(false)
    }
  }

  const handleEditTeacher = (teacher: Teacher) => {
    setEditingTeacher(teacher)
    setNewTeacher({
      name: teacher.name,
      teacherId: teacher.teacherId,
      contactInfo: teacher.contactInfo,
      department: teacher.department,
    })
    setShowEditTeacher(true)
  }

  const handleUpdateTeacher = () => {
    if (editingTeacher && newTeacher.name && newTeacher.teacherId) {
      setTeachers(teachers.map((t) => (t.id === editingTeacher.id ? { ...t, ...newTeacher } : t)))

      setNewTeacher({
        name: "",
        teacherId: "",
        contactInfo: "",
        department: "",
      })
      setEditingTeacher(null)
      setShowEditTeacher(false)
    }
  }

  const handleEditStudent = (student: Student) => {
    setEditingStudent(student)
    setNewStudent({
      name: student.name,
      studentId: student.studentId,
      gender: student.gender,
      dateOfBirth: student.dateOfBirth,
      contactInfo: student.contactInfo,
      enrollmentYear: student.enrollmentYear,
    })
    setShowEditStudent(true)
  }

  const handleUpdateStudent = () => {
    if (editingStudent && newStudent.name && newStudent.studentId) {
      setStudents(students.map((s) => (s.id === editingStudent.id ? { ...s, ...newStudent } : s)))
      setNewStudent({
        name: "",
        studentId: "",
        gender: "",
        dateOfBirth: "",
        contactInfo: "",
        enrollmentYear: "",
      })
      setEditingStudent(null)
      setShowEditStudent(false)
    }
  }

  const handleEditCourse = (course: Course) => {
    setEditingCourse(course)
    setNewCourse({
      courseCode: course.courseCode,
      courseName: course.courseName,
      description: course.description,
      credits: course.credits.toString(),
      department: course.department,
      instructor: course.instructor,
    })
    setShowEditCourse(true)
  }

  const handleUpdateCourse = () => {
    if (editingCourse && newCourse.courseCode && newCourse.courseName) {
      setCourses(
        courses.map((c) =>
          c.id === editingCourse.id ? { ...c, ...newCourse, credits: Number.parseInt(newCourse.credits) || 0 } : c,
        ),
      )
      setNewCourse({
        courseCode: "",
        courseName: "",
        description: "",
        credits: "",
        department: "",
        instructor: "",
      })
      setEditingCourse(null)
      setShowEditCourse(false)
    }
  }

  const handleChangePassword = () => {
    if (!user) return

    const { oldPassword, newPassword, confirmNewPassword } = changePasswordForm

    if (newPassword !== confirmNewPassword) {
      alert("New password and confirmation do not match.")
      return
    }
    if (newPassword.length < 6) {
      alert("New password must be at least 6 characters long.")
      return
    }

    const credentialsList: UserCredentials[] = JSON.parse(localStorage.getItem(`${user.role}Credentials`) || "[]")
    const userIndex = credentialsList.findIndex((cred) => cred.id === user.id)

    if (userIndex === -1) {
      alert("User not found.") // Should not happen if user is logged in
      return
    }

    // Only check old password if it's not a default password being changed
    if (!user.isDefaultPassword && credentialsList[userIndex].password !== oldPassword) {
      alert("Incorrect old password.")
      return
    }

    credentialsList[userIndex].password = newPassword
    credentialsList[userIndex].isDefaultPassword = false
    localStorage.setItem(`${user.role}Credentials`, JSON.stringify(credentialsList))

    // Update current user in state and localStorage
    const updatedUser = { ...user, password: newPassword, isDefaultPassword: false }
    setUser(updatedUser)
    localStorage.setItem("currentUser", JSON.stringify(updatedUser))

    alert("Password changed successfully!")
    setShowChangePasswordModal(false)
    setChangePasswordForm({ oldPassword: "", newPassword: "", confirmNewPassword: "" })
  }

  const handleAdminResetPassword = () => {
    const { userRole, userId } = adminResetPasswordForm

    if (!userRole || !userId) {
      alert("Please select a user to reset password for.")
      return
    }

    const localStorageKey = `${userRole}Credentials`
    const credentialsList: UserCredentials[] = JSON.parse(localStorage.getItem(localStorageKey) || "[]")
    const userIndex = credentialsList.findIndex((cred) => cred.id === userId)

    if (userIndex === -1) {
      alert("User not found.")
      return
    }

    const defaultPassword = `${credentialsList[userIndex].username}123`
    credentialsList[userIndex].password = defaultPassword
    credentialsList[userIndex].isDefaultPassword = true // Mark as default to force change
    localStorage.setItem(localStorageKey, JSON.stringify(credentialsList))

    // If the currently logged-in user's password is being reset, update their session
    if (user && user.id === userId && user.role === userRole) {
      const updatedUser = { ...user, password: defaultPassword, isDefaultPassword: true }
      setUser(updatedUser)
      localStorage.setItem("currentUser", JSON.stringify(updatedUser))
    }

    alert(
      `Password for ${credentialsList[userIndex].name} (${userRole}) reset to default: ${defaultPassword}. User will be prompted to change it on next login.`,
    )
    setShowAdminResetPasswordModal(false)
    setAdminResetPasswordForm({ userRole: "", userId: "" })
  }

  const getAllUsersForReset = () => {
    if (typeof window === "undefined") return [] as { id: string; name: string; role: string; username: string }[]
    const allUsers: { id: string; name: string; role: string; username: string }[] = []

    const adminCreds: UserCredentials[] = JSON.parse(localStorage.getItem("adminCredentials") || "[]")
    adminCreds.forEach((cred) =>
      allUsers.push({ id: cred.id, name: cred.name, role: cred.role, username: cred.username }),
    )

    const teacherCreds: UserCredentials[] = JSON.parse(localStorage.getItem("teacherCredentials") || "[]")
    teacherCreds.forEach((cred) =>
      allUsers.push({ id: cred.id, name: cred.name, role: cred.role, username: cred.username }),
    )

    const studentCreds: UserCredentials[] = JSON.parse(localStorage.getItem("studentCredentials") || "[]")
    studentCreds.forEach((cred) =>
      allUsers.push({ id: cred.id, name: cred.name, role: cred.role, username: cred.username }),
    )

    return allUsers
  }

  const filteredUsersForReset = getAllUsersForReset().filter((u) => {
    if (!adminResetPasswordForm.userRole) return true
    return u.role === adminResetPasswordForm.userRole
  })

  // If user is logged in, show their dashboard
  if (user) {
    // Delegate to role dashboards for the modern UI
    if (user.role === "admin") return <AdminDashboard />
    if (user.role === "teacher") return <TeacherDashboard />
    if (user.role === "student") return <StudentDashboard />
    return (
      <div className="min-h-screen">
        {/* Header */}
        <header className="sticky top-0 z-30 glass border-b">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center py-4">
              <div>
                <h1 className="text-2xl font-bold gradient-text">
                  {user.role === "admin"
                    ? "Admin Dashboard"
                    : user.role === "teacher"
                      ? "Teacher Dashboard"
                      : "Student Dashboard"}
                </h1>
                <p className="text-sm text-gray-600">Welcome back, {user.name}</p>
              </div>
              <div className="flex gap-2">
                <Button onClick={() => setShowChangePasswordModal(true)} variant="outline" size="sm">
                  Change Password
                </Button>
                <Button onClick={handleLogout} variant="outline" size="sm">
                  Logout
                </Button>
              </div>
            </div>
          </div>
        </header>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {user.role === "admin" && (
            <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
              <TabsList className="grid w-full grid-cols-5">
                <TabsTrigger value="overview">Overview</TabsTrigger>
                <TabsTrigger value="students">Students</TabsTrigger>
                <TabsTrigger value="teachers">Teachers</TabsTrigger>
                <TabsTrigger value="courses">Courses</TabsTrigger>
                <TabsTrigger value="reports">Reports</TabsTrigger>
              </TabsList>

              <TabsContent value="overview" className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  <Card>
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm font-medium text-gray-600">Total Students</p>
                          <p className="text-3xl font-bold text-gray-900">{students.length}</p>
                        </div>
                        <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                          <span className="text-blue-600 text-sm">👥</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm font-medium text-gray-600">Total Teachers</p>
                          <p className="text-3xl font-bold text-gray-900">{teachers.length}</p>
                        </div>
                        <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                          <span className="text-green-600 text-sm">👨‍🏫</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm font-medium text-gray-600">Total Courses</p>
                          <p className="text-3xl font-bold text-gray-900">{courses.length}</p>
                        </div>
                        <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">
                          <span className="text-purple-600 text-sm">📚</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm font-medium text-gray-600">Total Grades</p>
                          <p className="text-3xl font-bold text-gray-900">{grades.length}</p>
                        </div>
                        <div className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center">
                          <span className="text-orange-600 text-sm">📊</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <Card>
                    <CardHeader>
                      <CardTitle>Recent Students</CardTitle>
                      <CardDescription>Latest student enrollments</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {students.slice(0, 3).map((student) => (
                          <div key={student.id} className="flex items-center justify-between">
                            <div>
                              <p className="font-medium">{student.name}</p>
                              <p className="text-sm text-gray-600">{student.studentId}</p>
                            </div>
                            <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded-full text-xs">
                              {student.enrollmentYear}
                            </span>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle>Quick Actions</CardTitle>
                      <CardDescription>Common administrative tasks</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        <Button className="w-full justify-start" onClick={() => setShowAddStudent(true)}>
                          ➕ Add New Student
                        </Button>
                        <Button
                          className="w-full justify-start bg-transparent"
                          variant="outline"
                          onClick={() => setShowAddTeacher(true)}
                        >
                          👨‍🏫 Add New Teacher
                        </Button>
                        <Button
                          className="w-full justify-start bg-transparent"
                          variant="outline"
                          onClick={() => setShowAddCourse(true)}
                        >
                          📚 Create New Course
                        </Button>
                        <Button
                          className="w-full justify-start bg-transparent"
                          variant="outline"
                          onClick={() => setShowEnrollStudent(true)}
                        >
                          🎓 Enroll Student in Courses
                        </Button>
                        <Button
                          className="w-full justify-start bg-transparent"
                          variant="outline"
                          onClick={() => setShowReports(true)}
                        >
                          📊 Generate Reports
                        </Button>
                        <Button
                          className="w-full justify-start bg-transparent"
                          variant="outline"
                          onClick={() => setShowAddAdmin(true)}
                        >
                          👤 Add New Admin
                        </Button>
                        <Button
                          className="w-full justify-start bg-transparent"
                          variant="outline"
                          onClick={() => setShowAdminResetPasswordModal(true)}
                        >
                          🔑 Reset User Password
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>

              <TabsContent value="students" className="space-y-6">
                <div className="flex justify-between items-center">
                  <h2 className="text-2xl font-bold">Student Management</h2>
                  <div className="flex gap-2">
                    <Button onClick={() => setShowEnrollStudent(true)}>🎓 Enroll Student</Button>
                    <Button onClick={() => setShowAddStudent(true)}>➕ Add Student</Button>
                  </div>
                </div>

                <Card>
                  <CardContent className="p-0">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Student ID</TableHead>
                          <TableHead>Name</TableHead>
                          <TableHead>Gender</TableHead>
                          <TableHead>Enrollment Year</TableHead>
                          <TableHead>GPA</TableHead>
                          <TableHead>Actions</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {students.map((student) => (
                          <TableRow key={student.id}>
                            <TableCell className="font-medium">{student.studentId}</TableCell>
                            <TableCell>{student.name}</TableCell>
                            <TableCell>{student.gender}</TableCell>
                            <TableCell>{student.enrollmentYear}</TableCell>
                            <TableCell>
                              <Badge variant={student.gpa >= 3.5 ? "default" : "secondary"}>
                                {student.gpa.toFixed(1)}
                              </Badge>
                            </TableCell>
                            <TableCell>
                              <div className="flex gap-2">
                                <Button size="sm" variant="outline" onClick={() => handleEditStudent(student)}>
                                  Edit
                                </Button>
                                <AlertDialog>
                                  <AlertDialogTrigger asChild>
                                    <Button size="sm" variant="destructive">
                                      Delete
                                    </Button>
                                  </AlertDialogTrigger>
                                  <AlertDialogContent>
                                    <AlertDialogHeader>
                                      <AlertDialogTitle>Delete Student</AlertDialogTitle>
                                      <AlertDialogDescription>
                                        Are you sure you want to delete {student.name}? This action cannot be undone.
                                      </AlertDialogDescription>
                                    </AlertDialogHeader>
                                    <AlertDialogFooter>
                                      <AlertDialogCancel>Cancel</AlertDialogCancel>
                                      <AlertDialogAction onClick={() => deleteStudent(student.id)}>
                                        Delete
                                      </AlertDialogAction>
                                    </AlertDialogFooter>
                                  </AlertDialogContent>
                                </AlertDialog>
                              </div>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="teachers" className="space-y-6">
                <div className="flex justify-between items-center">
                  <h2 className="text-2xl font-bold">Teacher Management</h2>
                  <Button onClick={() => setShowAddTeacher(true)}>➕ Add Teacher</Button>
                </div>

                <Card>
                  <CardContent className="p-0">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Teacher ID</TableHead>
                          <TableHead>Name</TableHead>
                          <TableHead>Department</TableHead>
                          <TableHead>Contact</TableHead>
                          <TableHead>Courses</TableHead>
                          <TableHead>Actions</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {teachers.map((teacher) => (
                          <TableRow key={teacher.id}>
                            <TableCell className="font-medium">{teacher.teacherId}</TableCell>
                            <TableCell>{teacher.name}</TableCell>
                            <TableCell>{teacher.department}</TableCell>
                            <TableCell>{teacher.contactInfo}</TableCell>
                            <TableCell>
                              <div className="flex gap-1">
                                {teacher.courses.map((course) => (
                                  <Badge key={course} variant="secondary" className="text-xs">
                                    {course}
                                  </Badge>
                                ))}
                              </div>
                            </TableCell>
                            <TableCell>
                              <div className="flex gap-2">
                                <Button size="sm" variant="outline" onClick={() => handleEditTeacher(teacher)}>
                                  Edit
                                </Button>
                                <AlertDialog>
                                  <AlertDialogTrigger asChild>
                                    <Button size="sm" variant="destructive">
                                      Delete
                                    </Button>
                                  </AlertDialogTrigger>
                                  <AlertDialogContent>
                                    <AlertDialogHeader>
                                      <AlertDialogTitle>Delete Teacher</AlertDialogTitle>
                                      <AlertDialogDescription>
                                        Are you sure you want to delete {teacher.name}? This action cannot be undone.
                                      </AlertDialogDescription>
                                    </AlertDialogHeader>
                                    <AlertDialogFooter>
                                      <AlertDialogCancel>Cancel</AlertDialogCancel>
                                      <AlertDialogAction onClick={() => deleteTeacher(teacher.id)}>
                                        Delete
                                      </AlertDialogAction>
                                    </AlertDialogFooter>
                                  </AlertDialogContent>
                                </AlertDialog>
                              </div>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="courses" className="space-y-6">
                <div className="flex justify-between items-center">
                  <h2 className="text-2xl font-bold">Course Management</h2>
                  <Button onClick={() => setShowAddCourse(true)}>➕ Add Course</Button>
                </div>

                <Card>
                  <CardContent className="p-0">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Course Code</TableHead>
                          <TableHead>Course Name</TableHead>
                          <TableHead>Department</TableHead>
                          <TableHead>Credits</TableHead>
                          <TableHead>Instructor</TableHead>
                          <TableHead>Students</TableHead>
                          <TableHead>Actions</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {courses.map((course) => (
                          <TableRow key={course.id}>
                            <TableCell className="font-medium">{course.courseCode}</TableCell>
                            <TableCell>{course.courseName}</TableCell>
                            <TableCell>{course.department}</TableCell>
                            <TableCell>{course.credits}</TableCell>
                            <TableCell>{course.instructor}</TableCell>
                            <TableCell>
                              <Badge variant="secondary">{course.students.length}</Badge>
                            </TableCell>
                            <TableCell>
                              <div className="flex gap-2">
                                <Button size="sm" variant="outline" onClick={() => handleEditCourse(course)}>
                                  Edit
                                </Button>
                                <AlertDialog>
                                  <AlertDialogTrigger asChild>
                                    <Button size="sm" variant="destructive">
                                      Delete
                                    </Button>
                                  </AlertDialogTrigger>
                                  <AlertDialogContent>
                                    <AlertDialogHeader>
                                      <AlertDialogTitle>Delete Course</AlertDialogTitle>
                                      <AlertDialogDescription>
                                        Are you sure you want to delete {course.courseName}? This action cannot be
                                        undone.
                                      </AlertDialogDescription>
                                    </AlertDialogHeader>
                                    <AlertDialogFooter>
                                      <AlertDialogCancel>Cancel</AlertDialogCancel>
                                      <AlertDialogAction onClick={() => deleteCourse(course.id)}>
                                        Delete
                                      </AlertDialogAction>
                                    </AlertDialogFooter>
                                  </AlertDialogContent>
                                </AlertDialog>
                              </div>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="reports" className="space-y-6">
                <h2 className="text-2xl font-bold">Reports & Analytics</h2>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  <Card>
                    <CardHeader>
                      <CardTitle>Student Performance Report</CardTitle>
                      <CardDescription>Generate comprehensive student reports</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <Select value={selectedStudentReport} onValueChange={setSelectedStudentReport}>
                          <SelectTrigger>
                            <SelectValue placeholder="Select student" />
                          </SelectTrigger>
                          <SelectContent>
                            {students.map((student) => (
                              <SelectItem key={student.id} value={student.id}>
                                {student.name} ({student.studentId})
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <Button
                          className="w-full"
                          onClick={() => generateStudentReport(selectedStudentReport)}
                          disabled={!selectedStudentReport}
                        >
                          📄 Generate Report
                        </Button>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle>Course Analytics</CardTitle>
                      <CardDescription>View course performance statistics</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <Select value={selectedCourseReport} onValueChange={setSelectedCourseReport}>
                          <SelectTrigger>
                            <SelectValue placeholder="Select course" />
                          </SelectTrigger>
                          <SelectContent>
                            {courses.map((course) => (
                              <SelectItem key={course.id} value={course.id}>
                                {course.courseName} ({course.courseCode})
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <Button
                          className="w-full"
                          onClick={() => generateCourseReport(selectedCourseReport)}
                          disabled={!selectedCourseReport}
                        >
                          📊 View Analytics
                        </Button>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle>Grade Summary</CardTitle>
                      <CardDescription>Overall grade distribution</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div className="text-center">
                          <p className="text-2xl font-bold text-green-600">
                            {grades.length > 0
                              ? Math.round(
                                  (grades.filter((g) => (g.score / g.maxScore) * 100 >= 70).length / grades.length) *
                                    100,
                                )
                              : 0}
                            %
                          </p>
                          <p className="text-sm text-gray-600">Students Passing</p>
                        </div>
                        <Button className="w-full" onClick={() => setShowGradeSummary(true)}>
                          📈 Detailed Report
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Report Results */}
                {reportData && (
                  <Card>
                    <CardHeader>
                      <CardTitle>{reportData.title}</CardTitle>
                      <CardDescription>{reportData.description}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      {reportData.type === "student" && (
                        <div className="space-y-4">
                          <div className="grid grid-cols-2 gap-4">
                            <div>
                              <p className="text-sm font-medium text-gray-600">Student Information</p>
                              <p className="text-lg font-semibold">{reportData.data.name}</p>
                              <p className="text-sm text-gray-600">ID: {reportData.data.studentId}</p>
                              <p className="text-sm text-gray-600">Email: {reportData.data.contactInfo}</p>
                            </div>
                            <div>
                              <p className="text-sm font-medium text-gray-600">Academic Summary</p>
                              <p className="text-lg font-semibold">GPA: {reportData.data.gpa}</p>
                              <p className="text-sm text-gray-600">
                                Enrolled Courses: {reportData.data.enrolledCourses}
                              </p>
                              <p className="text-sm text-gray-600">Total Grades: {reportData.data.totalGrades}</p>
                            </div>
                          </div>

                          <div>
                            <p className="text-sm font-medium text-gray-600 mb-2">Course Performance</p>
                            <Table>
                              <TableHeader>
                                <TableRow>
                                  <TableHead>Course</TableHead>
                                  <TableHead>Average</TableHead>
                                  <TableHead>Status</TableHead>
                                </TableRow>
                              </TableHeader>
                              <TableBody>
                                {reportData.data.coursePerformance.map((course: any) => (
                                  <TableRow key={course.courseId}>
                                    <TableCell>{course.courseName}</TableCell>
                                    <TableCell>{course.average}%</TableCell>
                                    <TableCell>
                                      <Badge variant={course.average >= 70 ? "default" : "destructive"}>
                                        {course.average >= 70 ? "Passing" : "At Risk"}
                                      </Badge>
                                    </TableCell>
                                  </TableRow>
                                ))}
                              </TableBody>
                            </Table>
                          </div>
                        </div>
                      )}

                      {reportData.type === "course" && (
                        <div className="space-y-4">
                          <div className="grid grid-cols-3 gap-4">
                            <div className="text-center">
                              <p className="text-2xl font-bold text-blue-600">{reportData.data.enrolledStudents}</p>
                              <p className="text-sm text-gray-600">Enrolled Students</p>
                            </div>
                            <div className="text-center">
                              <p className="text-2xl font-bold text-green-600">{reportData.data.averageGrade}%</p>
                              <p className="text-sm text-gray-600">Class Average</p>
                            </div>
                            <div className="text-center">
                              <p className="text-2xl font-bold text-purple-600">{reportData.data.passingRate}%</p>
                              <p className="text-sm text-gray-600">Passing Rate</p>
                            </div>
                          </div>

                          <div>
                            <p className="text-sm font-medium text-gray-600 mb-2">Student Performance</p>
                            <Table>
                              <TableHeader>
                                <TableRow>
                                  <TableHead>Student ID</TableHead>
                                  <TableHead>Name</TableHead>
                                  <TableHead>Average</TableHead>
                                  <TableHead>Status</TableHead>
                                </TableRow>
                              </TableHeader>
                              <TableBody>
                                {reportData.data.studentPerformance.map((student: any) => (
                                  <TableRow key={student.studentId}>
                                    <TableCell>{student.studentId}</TableCell>
                                    <TableCell>{student.name}</TableCell>
                                    <TableCell>{student.average}%</TableCell>
                                    <TableCell>
                                      <Badge variant={student.average >= 70 ? "default" : "destructive"}>
                                        {student.average >= 70 ? "Passing" : "At Risk"}
                                      </Badge>
                                    </TableCell>
                                  </TableRow>
                                ))}
                              </TableBody>
                            </Table>
                          </div>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                )}
              </TabsContent>
            </Tabs>
          )}

          {user.role === "teacher" && (
            <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="courses">My Courses</TabsTrigger>
                <TabsTrigger value="grades">Grade Management</TabsTrigger>
                <TabsTrigger value="students">Student Lists</TabsTrigger>
              </TabsList>

              <TabsContent value="courses" className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <Card>
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm font-medium text-gray-600">My Courses</p>
                          <p className="text-3xl font-bold text-gray-900">
                            {courses.filter((c) => c.instructor === user.name).length}
                          </p>
                        </div>
                        <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                          <span className="text-blue-600 text-sm">📚</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm font-medium text-gray-600">Total Students</p>
                          <p className="text-3xl font-bold text-gray-900">
                            {courses
                              .filter((c) => c.instructor === user.name)
                              .reduce((total, course) => total + course.students.length, 0)}
                          </p>
                        </div>
                        <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                          <span className="text-green-600 text-sm">👥</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm font-medium text-gray-600">Pending Grades</p>
                          <p className="text-3xl font-bold text-gray-900">
                            {grades.filter((g) => g.status === "draft").length}
                          </p>
                        </div>
                        <div className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center">
                          <span className="text-orange-600 text-sm">📝</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {courses
                    .filter((course) => course.instructor === user.name)
                    .map((course) => (
                      <Card key={course.id}>
                        <CardHeader>
                          <CardTitle>{course.courseName}</CardTitle>
                          <CardDescription>
                            {course.courseCode} • {course.students.length} students enrolled
                          </CardDescription>
                        </CardHeader>
                        <CardContent>
                          <div className="space-y-4">
                            <div className="flex justify-between items-center">
                              <span className="text-sm text-gray-600">Credits</span>
                              <Badge variant="secondary">{course.credits}</Badge>
                            </div>
                            <div className="flex justify-between items-center">
                              <span className="text-sm text-gray-600">Department</span>
                              <span className="text-sm font-medium">{course.department}</span>
                            </div>
                            <Button
                              className="w-full"
                              onClick={() => {
                                setSelectedCourse(course.id)
                                setActiveTab("grades")
                              }}
                            >
                              Manage Grades
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                </div>
              </TabsContent>

              <TabsContent value="grades" className="space-y-6">
                <div className="flex justify-between items-center">
                  <h2 className="text-2xl font-bold">Grade Management</h2>
                  <div className="flex gap-4">
                    <Select value={selectedCourse} onValueChange={setSelectedCourse}>
                      <SelectTrigger className="w-64">
                        <SelectValue placeholder="Select course" />
                      </SelectTrigger>
                      <SelectContent>
                        {courses
                          .filter((c) => c.instructor === user.name)
                          .map((course) => (
                            <SelectItem key={course.id} value={course.id}>
                              {course.courseName} ({course.courseCode})
                            </SelectItem>
                          ))}
                      </SelectContent>
                    </Select>
                    <Button disabled={!selectedCourse} onClick={() => setShowGradeEntry(true)}>
                      Add Grade
                    </Button>
                  </div>
                </div>

                {selectedCourse && (
                  <Card>
                    <CardHeader>
                      <CardTitle>{courses.find((c) => c.id === selectedCourse)?.courseName} - Grade Book</CardTitle>
                    </CardHeader>
                    <CardContent className="p-0">
                      <Table>
                        <TableHeader>
                          <TableRow>
                            <TableHead>Student ID</TableHead>
                            <TableHead>Student Name</TableHead>
                            <TableHead>Average</TableHead>
                            <TableHead>Recent Grades</TableHead>
                            <TableHead>Actions</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {courses
                            .find((c) => c.id === selectedCourse)
                            ?.students.map((studentId) => {
                              const student = students.find((s) => s.id === studentId)
                              const average = calculateStudentAverage(studentId, selectedCourse)
                              const studentGrades = getCourseGrades(selectedCourse).filter(
                                (g) => g.studentId === studentId,
                              )

                              return (
                                <TableRow key={studentId}>
                                  <TableCell className="font-medium">{student?.studentId}</TableCell>
                                  <TableCell>{student?.name}</TableCell>
                                  <TableCell>
                                    <Badge variant={average >= 70 ? "default" : "destructive"}>
                                      {average > 0 ? `${average}%` : "No grades"}
                                    </Badge>
                                  </TableCell>
                                  <TableCell>
                                    <div className="flex gap-1">
                                      {studentGrades.slice(0, 3).map((grade) => (
                                        <Badge
                                          key={grade.id}
                                          variant={grade.status === "final" ? "default" : "outline"}
                                          className="text-xs"
                                        >
                                          {grade.type}: {grade.score}/{grade.maxScore}
                                        </Badge>
                                      ))}
                                    </div>
                                  </TableCell>
                                  <TableCell>
                                    <Button size="sm" variant="outline">
                                      View Details
                                    </Button>
                                  </TableCell>
                                </TableRow>
                              )
                            })}
                        </TableBody>
                      </Table>
                    </CardContent>
                  </Card>
                )}
              </TabsContent>

              <TabsContent value="students" className="space-y-6">
                <h2 className="text-2xl font-bold">My Students</h2>

                <div className="space-y-6">
                  {courses
                    .filter((course) => course.instructor === user.name)
                    .map((course) => (
                      <Card key={course.id}>
                        <CardHeader>
                          <CardTitle>{course.courseName}</CardTitle>
                          <CardDescription>
                            {course.courseCode} - {course.students.length} students enrolled
                          </CardDescription>
                        </CardHeader>
                        <CardContent className="p-0">
                          <Table>
                            <TableHeader>
                              <TableRow>
                                <TableHead>Student ID</TableHead>
                                <TableHead>Name</TableHead>
                                <TableHead>Contact</TableHead>
                                <TableHead>Current Average</TableHead>
                                <TableHead>Status</TableHead>
                              </TableRow>
                            </TableHeader>
                            <TableBody>
                              {course.students.map((studentId) => {
                                const student = students.find((s) => s.id === studentId)
                                const average = calculateStudentAverage(studentId, course.id)
                                return (
                                  <TableRow key={studentId}>
                                    <TableCell className="font-medium">{student?.studentId}</TableCell>
                                    <TableCell>{student?.name}</TableCell>
                                    <TableCell>{student?.contactInfo}</TableCell>
                                    <TableCell>{average > 0 ? `${average}%` : "No grades yet"}</TableCell>
                                    <TableCell>
                                      <Badge
                                        variant={average >= 70 ? "default" : average > 0 ? "destructive" : "secondary"}
                                      >
                                        {average >= 70 ? "Passing" : average > 0 ? "At Risk" : "No Data"}
                                      </Badge>
                                    </TableCell>
                                  </TableRow>
                                )
                              })}
                            </TableBody>
                          </Table>
                        </CardContent>
                      </Card>
                    ))}
                </div>
              </TabsContent>
            </Tabs>
          )}

          {user.role === "student" && (
            <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="overview">Overview</TabsTrigger>
                <TabsTrigger value="courses">My Courses</TabsTrigger>
                <TabsTrigger value="grades">Grades & Reports</TabsTrigger>
              </TabsList>

              <TabsContent value="overview" className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <Card>
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm font-medium text-gray-600">Enrolled Courses</p>
                          <p className="text-3xl font-bold text-gray-900">
                            {courses.filter((c) => c.students.includes(user.id)).length}
                          </p>
                        </div>
                        <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                          <span className="text-blue-600 text-sm">📚</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm font-medium text-gray-600">Current GPA</p>
                          <p className="text-3xl font-bold text-gray-900">3.7</p>
                        </div>
                        <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                          <span className="text-green-600 text-sm">📊</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm font-medium text-gray-600">Total Credits</p>
                          <p className="text-3xl font-bold text-gray-900">
                            {courses
                              .filter((c) => c.students.includes(user.id))
                              .reduce((total, course) => total + course.credits, 0)}
                          </p>
                        </div>
                        <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">
                          <span className="text-purple-600 text-sm">🎓</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Card>
                    <CardHeader>
                      <CardTitle>Recent Grades</CardTitle>
                      <CardDescription>Your latest assessment results</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {getStudentGrades("1")
                          .slice(0, 5)
                          .map((grade) => {
                            const course = courses.find((c) => c.id === grade.courseId)
                            const percentage = Math.round((grade.score / grade.maxScore) * 100)
                            return (
                              <div key={grade.id} className="flex items-center justify-between">
                                <div>
                                  <p className="font-medium">{grade.type}</p>
                                  <p className="text-sm text-gray-600">{course?.courseCode}</p>
                                </div>
                                <div className="text-right">
                                  <p
                                    className={`font-medium ${
                                      percentage >= 90
                                        ? "text-green-600"
                                        : percentage >= 80
                                          ? "text-blue-600"
                                          : percentage >= 70
                                            ? "text-yellow-600"
                                            : "text-red-600"
                                    }`}
                                  >
                                    {grade.score}/{grade.maxScore}
                                  </p>
                                  <p className="text-sm text-gray-600">{percentage}%</p>
                                </div>
                              </div>
                            )
                          })}
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle>Course Progress</CardTitle>
                      <CardDescription>Your performance in each course</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {courses
                          .filter((c) => c.students.includes(user.id))
                          .map((course) => {
                            const average = calculateStudentAverage("1", course.id)
                            return (
                              <div key={course.id}>
                                <div className="flex justify-between items-center mb-2">
                                  <span className="text-sm font-medium">{course.courseCode}</span>
                                  <span className="text-sm text-gray-600">{average}%</span>
                                </div>
                                <div className="w-full bg-gray-200 rounded-full h-2">
                                  <div
                                    className={`h-2 rounded-full ${
                                      average >= 90
                                        ? "bg-green-600"
                                        : average >= 80
                                          ? "bg-blue-600"
                                          : average >= 70
                                            ? "bg-yellow-600"
                                            : "bg-red-600"
                                    }`}
                                    style={{ width: `${average}%` }}
                                  ></div>
                                </div>
                              </div>
                            )
                          })}
                      </div>
                    </CardContent>
                  </Card>
                </div>

                <Card>
                  <CardHeader>
                    <CardTitle>Quick Actions</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <Button className="w-full" onClick={() => setShowStudentGrades(true)}>
                        📊 View All Grades
                      </Button>
                      <Button className="w-full bg-transparent" variant="outline">
                        📄 Download Report Card
                      </Button>
                      <Button className="w-full bg-transparent" variant="outline">
                        📚 View Course Schedule
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="courses" className="space-y-6">
                <h2 className="text-2xl font-bold">My Courses</h2>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {courses
                    .filter((c) => c.students.includes(user.id))
                    .map((course) => {
                      const average = calculateStudentAverage("1", course.id)
                      return (
                        <Card key={course.id}>
                          <CardHeader>
                            <CardTitle>{course.courseName}</CardTitle>
                            <CardDescription>
                              {course.courseCode} • {course.credits} Credits
                            </CardDescription>
                          </CardHeader>
                          <CardContent>
                            <div className="space-y-4">
                              <div className="flex items-center justify-between">
                                <span className="text-sm text-gray-600">Instructor</span>
                                <span className="text-sm font-medium">{course.instructor}</span>
                              </div>
                              <div className="flex items-center justify-between">
                                <span className="text-sm text-gray-600">Current Grade</span>
                                <Badge
                                  variant={
                                    average >= 90
                                      ? "default"
                                      : average >= 80
                                        ? "secondary"
                                        : average >= 70
                                          ? "outline"
                                          : "destructive"
                                  }
                                >
                                  {average > 0 ? `${average}%` : "No grades"}
                                </Badge>
                              </div>
                              <div className="flex items-center justify-between">
                                <span className="text-sm text-gray-600">Assessments</span>
                                <span className="text-sm font-medium">
                                  {getCourseGrades(course.id).filter((g) => g.studentId === "1").length}
                                </span>
                              </div>
                              <div className="w-full bg-gray-200 rounded-full h-2">
                                <div
                                  className={`h-2 rounded-full ${
                                    average >= 90
                                      ? "bg-green-600"
                                      : average >= 80
                                        ? "bg-blue-600"
                                        : average >= 70
                                          ? "bg-yellow-600"
                                          : "bg-red-600"
                                  }`}
                                  style={{ width: `${average}%` }}
                                ></div>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      )
                    })}
                </div>
              </TabsContent>

              <TabsContent value="grades" className="space-y-6">
                <div className="flex justify-between items-center">
                  <h2 className="text-2xl font-bold">Grades & Reports</h2>
                  <Button onClick={handleDownloadReport}>📄 Download Report Card</Button>
                </div>

                <div className="space-y-6">
                  {courses
                    .filter((c) => c.students.includes(user.id))
                    .map((course) => {
                      const courseGrades = getCourseGrades(course.id).filter((g) => g.studentId === "1")
                      const average = calculateStudentAverage("1", course.id)
                      return (
                        <Card key={course.id}>
                          <CardHeader>
                            <CardTitle className="flex items-center justify-between">
                              <span>{course.courseName}</span>
                              <Badge
                                variant={
                                  average >= 90
                                    ? "default"
                                    : average >= 80
                                      ? "secondary"
                                      : average >= 70
                                        ? "outline"
                                        : "destructive"
                                }
                              >
                                Average: {average > 0 ? `${average}%` : "No grades"}
                              </Badge>
                            </CardTitle>
                            <CardDescription>
                              {course.courseCode} • Instructor: {course.instructor}
                            </CardDescription>
                          </CardHeader>
                          <CardContent className="p-0">
                            <Table>
                              <TableHeader>
                                <TableRow>
                                  <TableHead>Assessment</TableHead>
                                  <TableHead>Score</TableHead>
                                  <TableHead>Percentage</TableHead>
                                  <TableHead>Date</TableHead>
                                  <TableHead>Status</TableHead>
                                </TableRow>
                              </TableHeader>
                              <TableBody>
                                {courseGrades.length > 0 ? (
                                  courseGrades.map((grade) => {
                                    const percentage = Math.round((grade.score / grade.maxScore) * 100)
                                    return (
                                      <TableRow key={grade.id}>
                                        <TableCell className="font-medium">{grade.type}</TableCell>
                                        <TableCell>
                                          {grade.score}/{grade.maxScore}
                                        </TableCell>
                                        <TableCell>
                                          <span
                                            className={
                                              percentage >= 90
                                                ? "text-green-600"
                                                : percentage >= 80
                                                  ? "text-blue-600"
                                                  : percentage >= 70
                                                    ? "text-yellow-600"
                                                    : "text-red-600"
                                            }
                                          >
                                            {percentage}%
                                          </span>
                                        </TableCell>
                                        <TableCell>{new Date(grade.date).toLocaleDateString()}</TableCell>
                                        <TableCell>
                                          <Badge variant={grade.status === "final" ? "default" : "secondary"}>
                                            {grade.status === "final" ? "Final" : "Draft"}
                                          </Badge>
                                        </TableCell>
                                      </TableRow>
                                    )
                                  })
                                ) : (
                                  <TableRow>
                                    <TableCell colSpan={5} className="text-center text-gray-500">
                                      No grades available yet
                                    </TableCell>
                                  </TableRow>
                                )}
                              </TableBody>
                            </Table>
                          </CardContent>
                        </Card>
                      )
                    })}
                </div>
              </TabsContent>
            </Tabs>
          )}
        </div>

        {/* Add Student Modal */}
        <Dialog open={showAddStudent} onOpenChange={setShowAddStudent}>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>Add New Student</DialogTitle>
              <DialogDescription>Enter student information to create a new record.</DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="studentName">Full Name</Label>
                <Input
                  id="studentName"
                  placeholder="Enter student name"
                  value={newStudent.name}
                  onChange={(e) => setNewStudent({ ...newStudent, name: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="studentId">Student ID</Label>
                <Input
                  id="studentId"
                  placeholder="Enter student ID"
                  value={newStudent.studentId}
                  onChange={(e) => setNewStudent({ ...newStudent, studentId: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="gender">Gender</Label>
                <Select
                  value={newStudent.gender}
                  onValueChange={(value) => setNewStudent({ ...newStudent, gender: value })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select gender" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Male">Male</SelectItem>
                    <SelectItem value="Female">Female</SelectItem>
                    <SelectItem value="Other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="dob">Date of Birth</Label>
                <Input
                  id="dob"
                  type="date"
                  value={newStudent.dateOfBirth}
                  onChange={(e) => setNewStudent({ ...newStudent, dateOfBirth: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="contact">Contact Info</Label>
                <Input
                  id="contact"
                  placeholder="Email or phone"
                  value={newStudent.contactInfo}
                  onChange={(e) => setNewStudent({ ...newStudent, contactInfo: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="enrollmentYear">Enrollment Year</Label>
                <Input
                  id="enrollmentYear"
                  placeholder="2024"
                  value={newStudent.enrollmentYear}
                  onChange={(e) => setNewStudent({ ...newStudent, enrollmentYear: e.target.value })}
                />
              </div>
              <Button className="w-full" onClick={handleAddStudent}>
                Add Student
              </Button>
            </div>
          </DialogContent>
        </Dialog>

        {/* Add Teacher Modal */}
        <Dialog open={showAddTeacher} onOpenChange={setShowAddTeacher}>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>Add New Teacher</DialogTitle>
              <DialogDescription>Enter teacher information to create a new record.</DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="teacherName">Full Name</Label>
                <Input
                  id="teacherName"
                  placeholder="Enter teacher name"
                  value={newTeacher.name}
                  onChange={(e) => setNewTeacher({ ...newTeacher, name: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="teacherId">Teacher ID</Label>
                <Input
                  id="teacherId"
                  placeholder="Enter teacher ID"
                  value={newTeacher.teacherId}
                  onChange={(e) => setNewTeacher({ ...newTeacher, teacherId: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="teacherContact">Contact Info</Label>
                <Input
                  id="teacherContact"
                  placeholder="Email or phone"
                  value={newTeacher.contactInfo}
                  onChange={(e) => setNewTeacher({ ...newTeacher, contactInfo: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="department">Department</Label>
                <Select
                  value={newTeacher.department}
                  onValueChange={(value) => setNewTeacher({ ...newTeacher, department: value })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select department" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Computer Science">Computer Science</SelectItem>
                    <SelectItem value="Mathematics">Mathematics</SelectItem>
                    <SelectItem value="Physics">Physics</SelectItem>
                    <SelectItem value="Chemistry">Chemistry</SelectItem>
                    <SelectItem value="Biology">Biology</SelectItem>
                    <SelectItem value="English">English</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <Button className="w-full" onClick={handleAddTeacher}>
                Add Teacher
              </Button>
            </div>
          </DialogContent>
        </Dialog>

        {/* Add Course Modal */}
        <Dialog open={showAddCourse} onOpenChange={setShowAddCourse}>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>Add New Course</DialogTitle>
              <DialogDescription>Enter course information to create a new record.</DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="courseCode">Course Code</Label>
                <Input
                  id="courseCode"
                  placeholder="CS101"
                  value={newCourse.courseCode}
                  onChange={(e) => setNewCourse({ ...newCourse, courseCode: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="courseName">Course Name</Label>
                <Input
                  id="courseName"
                  placeholder="Introduction to Programming"
                  value={newCourse.courseName}
                  onChange={(e) => setNewCourse({ ...newCourse, courseName: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="courseDescription">Description</Label>
                <Textarea
                  id="courseDescription"
                  placeholder="Course description"
                  value={newCourse.description}
                  onChange={(e) => setNewCourse({ ...newCourse, description: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="credits">Credits</Label>
                <Input
                  id="credits"
                  type="number"
                  placeholder="3"
                  value={newCourse.credits}
                  onChange={(e) => setNewCourse({ ...newCourse, credits: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="courseDepartment">Department</Label>
                <Select
                  value={newCourse.department}
                  onValueChange={(value) => setNewCourse({ ...newCourse, department: value })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select department" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Computer Science">Computer Science</SelectItem>
                    <SelectItem value="Mathematics">Mathematics</SelectItem>
                    <SelectItem value="Physics">Physics</SelectItem>
                    <SelectItem value="Chemistry">Chemistry</SelectItem>
                    <SelectItem value="Biology">Biology</SelectItem>
                    <SelectItem value="English">English</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="instructor">Instructor</Label>
                <Select
                  value={newCourse.instructor}
                  onValueChange={(value) => setNewCourse({ ...newCourse, instructor: value })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select instructor" />
                  </SelectTrigger>
                  <SelectContent>
                    {teachers.map((teacher) => (
                      <SelectItem key={teacher.id} value={teacher.name}>
                        {teacher.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <Button className="w-full" onClick={handleAddCourse}>
                Add Course
              </Button>
            </div>
          </DialogContent>
        </Dialog>

        {/* Add Grade Modal */}
        <Dialog open={showGradeEntry} onOpenChange={setShowGradeEntry}>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>Add New Grade</DialogTitle>
              <DialogDescription>Enter grade information for the selected course.</DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="gradeStudent">Student</Label>
                <Select
                  value={newGrade.studentId}
                  onValueChange={(value) => setNewGrade({ ...newGrade, studentId: value })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select student" />
                  </SelectTrigger>
                  <SelectContent>
                    {selectedCourse &&
                      courses
                        .find((c) => c.id === selectedCourse)
                        ?.students.map((studentId) => {
                          const student = students.find((s) => s.id === studentId)
                          return (
                            <SelectItem key={studentId} value={studentId}>
                              {student?.name} ({student?.studentId})
                            </SelectItem>
                          )
                        })}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="gradeType">Grade Type</Label>
                <Select value={newGrade.type} onValueChange={(value) => setNewGrade({ ...newGrade, type: value })}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select grade type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Assignment">Assignment</SelectItem>
                    <SelectItem value="Test">Test</SelectItem>
                    <SelectItem value="Final">Final</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="score">Score</Label>
                  <Input
                    id="score"
                    type="number"
                    placeholder="85"
                    value={newGrade.score}
                    onChange={(e) => setNewGrade({ ...newGrade, score: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="maxScore">Max Score</Label>
                  <Input
                    id="maxScore"
                    type="number"
                    placeholder="100"
                    value={newGrade.maxScore}
                    onChange={(e) => setNewGrade({ ...newGrade, maxScore: e.target.value })}
                  />
                </div>
              </div>
              <div className="flex gap-2">
                <Button className="flex-1" onClick={() => handleAddGrade("draft")}>
                  💾 Save as Draft
                </Button>
                <Button className="flex-1" onClick={() => handleAddGrade("final")}>
                  ✅ Submit Final
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>

        {/* Enroll Student Modal */}
        <Dialog open={showEnrollStudent} onOpenChange={setShowEnrollStudent}>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>Enroll Student in Courses</DialogTitle>
              <DialogDescription>Select a student and courses to enroll them in.</DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="enrollStudent">Select Student</Label>
                <Select
                  value={enrollmentForm.studentId}
                  onValueChange={(value) => setEnrollmentForm({ ...enrollmentForm, studentId: value })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Choose student" />
                  </SelectTrigger>
                  <SelectContent>
                    {students.map((student) => (
                      <SelectItem key={student.id} value={student.id}>
                        {student.name} ({student.studentId})
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Select Courses</Label>
                <div className="space-y-2 max-h-48 overflow-y-auto">
                  {courses.map((course) => (
                    <div key={course.id} className="flex items-center space-x-2">
                      <input
                        type="checkbox"
                        id={`course-${course.id}`}
                        checked={enrollmentForm.courseIds.includes(course.id)}
                        onChange={(e) => {
                          if (e.target.checked) {
                            setEnrollmentForm({
                              ...enrollmentForm,
                              courseIds: [...enrollmentForm.courseIds, course.id],
                            })
                          } else {
                            setEnrollmentForm({
                              ...enrollmentForm,
                              courseIds: enrollmentForm.courseIds.filter((id) => id !== course.id),
                            })
                          }
                        }}
                        className="rounded border-gray-300"
                      />
                      <label htmlFor={`course-${course.id}`} className="text-sm">
                        {course.courseName} ({course.courseCode}) - {course.instructor}
                      </label>
                    </div>
                  ))}
                </div>
              </div>

              <div className="text-sm text-gray-600">Selected: {enrollmentForm.courseIds.length} course(s)</div>

              <Button
                className="w-full"
                onClick={handleEnrollStudent}
                disabled={!enrollmentForm.studentId || enrollmentForm.courseIds.length === 0}
              >
                Enroll Student
              </Button>
            </div>
          </DialogContent>
        </Dialog>

        {/* Grade Summary Modal */}
        <Dialog open={showGradeSummary} onOpenChange={setShowGradeSummary}>
          <DialogContent className="max-w-4xl">
            <DialogHeader>
              <DialogTitle>Grade Distribution Summary</DialogTitle>
              <DialogDescription>Overall academic performance across all courses</DialogDescription>
            </DialogHeader>
            <div className="space-y-6">
              <div className="grid grid-cols-4 gap-4">
                <div className="text-center">
                  <p className="text-2xl font-bold text-green-600">
                    {grades.filter((g) => (g.score / g.maxScore) * 100 >= 90).length}
                  </p>
                  <p className="text-sm text-gray-600">A Grades (90%+)</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold text-blue-600">
                    {
                      grades.filter((g) => {
                        const percent = (g.score / g.maxScore) * 100
                        return percent >= 80 && percent < 90
                      }).length
                    }
                  </p>
                  <p className="text-sm text-gray-600">B Grades (80-89%)</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold text-yellow-600">
                    {
                      grades.filter((g) => {
                        const percent = (g.score / g.maxScore) * 100
                        return percent >= 70 && percent < 80
                      }).length
                    }
                  </p>
                  <p className="text-sm text-gray-600">C Grades (70-79%)</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold text-red-600">
                    {grades.filter((g) => (g.score / g.maxScore) * 100 < 70).length}
                  </p>
                  <p className="text-sm text-gray-600">Below 70%</p>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold mb-4">Recent Grades</h3>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Student</TableHead>
                      <TableHead>Course</TableHead>
                      <TableHead>Assessment</TableHead>
                      <TableHead>Score</TableHead>
                      <TableHead>Percentage</TableHead>
                      <TableHead>Date</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {grades
                      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
                      .slice(0, 10)
                      .map((grade) => {
                        const student = students.find((s) => s.id === grade.studentId)
                        const course = courses.find((c) => c.id === grade.courseId)
                        const percentage = Math.round((grade.score / grade.maxScore) * 100)

                        return (
                          <TableRow key={grade.id}>
                            <TableCell>{student?.name}</TableCell>
                            <TableCell>{course?.courseCode}</TableCell>
                            <TableCell>{grade.type}</TableCell>
                            <TableCell>
                              {grade.score}/{grade.maxScore}
                            </TableCell>
                            <TableCell>
                              <Badge variant={percentage >= 70 ? "default" : "destructive"}>{percentage}%</Badge>
                            </TableCell>
                            <TableCell>{new Date(grade.date).toLocaleDateString()}</TableCell>
                          </TableRow>
                        )
                      })}
                  </TableBody>
                </Table>
              </div>
            </div>
          </DialogContent>
        </Dialog>

        {/* Add Admin Modal */}
        <Dialog open={showAddAdmin} onOpenChange={setShowAddAdmin}>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>Add New Admin</DialogTitle>
              <DialogDescription>Enter admin information to create a new administrator account.</DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="adminName">Full Name</Label>
                <Input
                  id="adminName"
                  placeholder="Enter admin name"
                  value={newAdmin.name}
                  onChange={(e) => setNewAdmin({ ...newAdmin, name: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="adminUsername">Username</Label>
                <Input
                  id="adminUsername"
                  placeholder="Enter username"
                  value={newAdmin.username}
                  onChange={(e) => setNewAdmin({ ...newAdmin, username: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="adminContact">Contact Info</Label>
                <Input
                  id="adminContact"
                  placeholder="Email or phone"
                  value={newAdmin.contactInfo}
                  onChange={(e) => setNewAdmin({ ...newAdmin, contactInfo: e.target.value })}
                />
              </div>
              <Button className="w-full" onClick={handleAddAdmin}>
                Add Admin
              </Button>
            </div>
          </DialogContent>
        </Dialog>

        {/* Edit Teacher Modal */}
        <Dialog open={showEditTeacher} onOpenChange={setShowEditTeacher}>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>Edit Teacher</DialogTitle>
              <DialogDescription>Update teacher information.</DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="editTeacherName">Full Name</Label>
                <Input
                  id="editTeacherName"
                  placeholder="Enter teacher name"
                  value={newTeacher.name}
                  onChange={(e) => setNewTeacher({ ...newTeacher, name: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="editTeacherId">Teacher ID</Label>
                <Input
                  id="editTeacherId"
                  placeholder="Enter teacher ID"
                  value={newTeacher.teacherId}
                  onChange={(e) => setNewTeacher({ ...newTeacher, teacherId: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="editTeacherContact">Contact Info</Label>
                <Input
                  id="editTeacherContact"
                  placeholder="Email or phone"
                  value={newTeacher.contactInfo}
                  onChange={(e) => setNewTeacher({ ...newTeacher, contactInfo: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="editDepartment">Department</Label>
                <Select
                  value={newTeacher.department}
                  onValueChange={(value) => setNewTeacher({ ...newTeacher, department: value })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select department" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Computer Science">Computer Science</SelectItem>
                    <SelectItem value="Mathematics">Mathematics</SelectItem>
                    <SelectItem value="Physics">Physics</SelectItem>
                    <SelectItem value="Chemistry">Chemistry</SelectItem>
                    <SelectItem value="Biology">Biology</SelectItem>
                    <SelectItem value="English">English</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <Button className="w-full" onClick={handleUpdateTeacher}>
                Update Teacher
              </Button>
            </div>
          </DialogContent>
        </Dialog>

        {/* Edit Student Modal */}
        <Dialog open={showEditStudent} onOpenChange={setShowEditStudent}>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>Edit Student</DialogTitle>
              <DialogDescription>Update student information.</DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="editStudentName">Full Name</Label>
                <Input
                  id="editStudentName"
                  placeholder="Enter student name"
                  value={newStudent.name}
                  onChange={(e) => setNewStudent({ ...newStudent, name: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="editStudentId">Student ID</Label>
                <Input
                  id="editStudentId"
                  placeholder="Enter student ID"
                  value={newStudent.studentId}
                  onChange={(e) => setNewStudent({ ...newStudent, studentId: e.target.value })}
                  disabled // Student ID usually not editable
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="editStudentGender">Gender</Label>
                <Select
                  value={newStudent.gender}
                  onValueChange={(value) => setNewStudent({ ...newStudent, gender: value })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select gender" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Male">Male</SelectItem>
                    <SelectItem value="Female">Female</SelectItem>
                    <SelectItem value="Other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="editStudentDob">Date of Birth</Label>
                <Input
                  id="editStudentDob"
                  type="date"
                  value={newStudent.dateOfBirth}
                  onChange={(e) => setNewStudent({ ...newStudent, dateOfBirth: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="editStudentContact">Contact Info</Label>
                <Input
                  id="editStudentContact"
                  placeholder="Email or phone"
                  value={newStudent.contactInfo}
                  onChange={(e) => setNewStudent({ ...newStudent, contactInfo: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="editStudentEnrollmentYear">Enrollment Year</Label>
                <Input
                  id="editStudentEnrollmentYear"
                  placeholder="2024"
                  value={newStudent.enrollmentYear}
                  onChange={(e) => setNewStudent({ ...newStudent, enrollmentYear: e.target.value })}
                />
              </div>
              <Button className="w-full" onClick={handleUpdateStudent}>
                Update Student
              </Button>
            </div>
          </DialogContent>
        </Dialog>

        {/* Edit Course Modal */}
        <Dialog open={showEditCourse} onOpenChange={setShowEditCourse}>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>Edit Course</DialogTitle>
              <DialogDescription>Update course information.</DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="editCourseCode">Course Code</Label>
                <Input
                  id="editCourseCode"
                  placeholder="CS101"
                  value={newCourse.courseCode}
                  onChange={(e) => setNewCourse({ ...newCourse, courseCode: e.target.value })}
                  disabled // Course Code usually not editable
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="editCourseName">Course Name</Label>
                <Input
                  id="editCourseName"
                  placeholder="Introduction to Programming"
                  value={newCourse.courseName}
                  onChange={(e) => setNewCourse({ ...newCourse, courseName: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="editCourseDescription">Description</Label>
                <Textarea
                  id="editCourseDescription"
                  placeholder="Course description"
                  value={newCourse.description}
                  onChange={(e) => setNewCourse({ ...newCourse, description: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="editCredits">Credits</Label>
                <Input
                  id="editCredits"
                  type="number"
                  placeholder="3"
                  value={newCourse.credits}
                  onChange={(e) => setNewCourse({ ...newCourse, credits: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="editCourseDepartment">Department</Label>
                <Select
                  value={newCourse.department}
                  onValueChange={(value) => setNewCourse({ ...newCourse, department: value })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select department" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Computer Science">Computer Science</SelectItem>
                    <SelectItem value="Mathematics">Mathematics</SelectItem>
                    <SelectItem value="Physics">Physics</SelectItem>
                    <SelectItem value="Chemistry">Chemistry</SelectItem>
                    <SelectItem value="Biology">Biology</SelectItem>
                    <SelectItem value="English">English</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="editInstructor">Instructor</Label>
                <Select
                  value={newCourse.instructor}
                  onValueChange={(value) => setNewCourse({ ...newCourse, instructor: value })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select instructor" />
                  </SelectTrigger>
                  <SelectContent>
                    {teachers.map((teacher) => (
                      <SelectItem key={teacher.id} value={teacher.name}>
                        {teacher.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <Button className="w-full" onClick={handleUpdateCourse}>
                Update Course
              </Button>
            </div>
          </DialogContent>
        </Dialog>

        {/* Change Password Modal (for all users) */}
        <Dialog open={showChangePasswordModal} onOpenChange={setShowChangePasswordModal}>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>Change Your Password</DialogTitle>
              <DialogDescription>
                {user?.isDefaultPassword
                  ? "Please change your default password to continue."
                  : "Enter your current and new password."}
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              {!user?.isDefaultPassword && (
                <div className="space-y-2">
                  <Label htmlFor="oldPassword">Old Password</Label>
                  <Input
                    id="oldPassword"
                    type="password"
                    value={changePasswordForm.oldPassword}
                    onChange={(e) => setChangePasswordForm({ ...changePasswordForm, oldPassword: e.target.value })}
                  />
                </div>
              )}
              <div className="space-y-2">
                <Label htmlFor="newPassword">New Password</Label>
                <Input
                  id="newPassword"
                  type="password"
                  value={changePasswordForm.newPassword}
                  onChange={(e) => setChangePasswordForm({ ...changePasswordForm, newPassword: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="confirmNewPassword">Confirm New Password</Label>
                <Input
                  id="confirmNewPassword"
                  type="password"
                  value={changePasswordForm.confirmNewPassword}
                  onChange={(e) => setChangePasswordForm({ ...changePasswordForm, confirmNewPassword: e.target.value })}
                />
              </div>
              <div className="flex gap-2">
                <Button className="flex-1" onClick={handleChangePassword}>
                  Change Password
                </Button>
                {user?.isDefaultPassword && (
                  <Button
                    className="flex-1 bg-transparent"
                    variant="outline"
                    onClick={() => {
                      setShowChangePasswordModal(false)
                      setChangePasswordForm({ oldPassword: "", newPassword: "", confirmNewPassword: "" })
                    }}
                  >
                    Skip for now
                  </Button>
                )}
              </div>
            </div>
          </DialogContent>
        </Dialog>

        {/* Admin Reset Password Modal */}
        <Dialog open={showAdminResetPasswordModal} onOpenChange={setShowAdminResetPasswordModal}>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>Reset User Password</DialogTitle>
              <DialogDescription>Select a user to reset their password to a default value.</DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="resetUserRole">User Role</Label>
                <Select
                  value={adminResetPasswordForm.userRole}
                  onValueChange={(value) =>
                    setAdminResetPasswordForm({ ...adminResetPasswordForm, userRole: value, userId: "" })
                  }
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select role" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="admin">Administrator</SelectItem>
                    <SelectItem value="teacher">Teacher</SelectItem>
                    <SelectItem value="student">Student</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="resetUserId">Select User</Label>
                <Select
                  value={adminResetPasswordForm.userId}
                  onValueChange={(value) => setAdminResetPasswordForm({ ...adminResetPasswordForm, userId: value })}
                  disabled={!adminResetPasswordForm.userRole}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select user" />
                  </SelectTrigger>
                  <SelectContent>
                    {filteredUsersForReset.map((u) => (
                      <SelectItem key={u.id} value={u.id}>
                        {u.name} ({u.role})
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <Button className="w-full" onClick={handleAdminResetPassword} disabled={!adminResetPasswordForm.userId}>
                Reset Password to Default
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    )
  }

  // Login form
  return (
    <div className="min-h-screen relative flex items-center justify-center p-6">
      <Card className="w-full max-w-md soft-shadow-hover relative overflow-hidden">
        <div className="hero-ring" />
        <CardHeader className="space-y-1">
          <CardTitle className="text-2xl font-bold text-center gradient-text">School Management System</CardTitle>
          <CardDescription className="text-center">Sign in to access your dashboard</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="username">Username</Label>
              <Input
                id="username"
                type="text"
                placeholder="Enter your username"
                value={loginForm.username}
                onChange={(e) => setLoginForm({ ...loginForm, username: e.target.value })}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                placeholder="Enter your password"
                value={loginForm.password}
                onChange={(e) => setLoginForm({ ...loginForm, password: e.target.value })}
                required
              />
            </div>
            <Button type="submit" className="w-full">
              Sign In
            </Button>
          </form>
          <div className="mt-4 p-4 bg-gray-50 rounded-lg">
            <p className="font-semibold text-sm mb-2">Demo Credentials:</p>
            <div className="text-xs space-y-1">
              <p>
                <strong>Admin:</strong> admin / password123
              </p>
              <p>
                <strong>Teacher:</strong> sarah.johnson / password123
              </p>
              <p>
                <strong>Student:</strong> john.smith / password123
              </p>
              <p className="text-gray-500 mt-2">All users use the same password: password123</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
