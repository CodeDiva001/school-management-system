"use client"

import React, { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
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
import { LayoutDashboard, Users as UsersIcon, GraduationCap, BookOpen, FileText, Settings, Cog, Bell, Calendar, BarChart3, Sun, Moon, LogOut, Plus, Edit, Trash2, Users } from "lucide-react"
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
import { AnalyticsDashboard } from "./analytics-dashboard"
import { NotificationCenter } from "./notification-center"
import { CalendarWidget } from "./calendar-widget"
import { SettingsPanel } from "./settings-panel"
import { useAuth } from "@/contexts/auth-context"
import { useTheme } from "next-themes"
import jsPDF from "jspdf"
import autoTable from "jspdf-autotable"

interface Student {
  id: string
  name: string
  studentId: string
  gender: string
  dateOfBirth: string
  contactInfo: string
  enrollmentYear: string
  gpa: number
  email?: string
  courses?: string[]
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
  status?: "active" | "completed"
}

export function AdminDashboard() {
  const { user, logout } = useAuth()
  const [students, setStudents] = useState<Student[]>([])
  const [teachers, setTeachers] = useState<Teacher[]>([])
  const [courses, setCourses] = useState<Course[]>([])
  const [activeTab, setActiveTab] = useState("overview")
  
  // Dialog states
  const [showAddStudent, setShowAddStudent] = useState(false)
  const [showAddTeacher, setShowAddTeacher] = useState(false)
  const [showAddCourse, setShowAddCourse] = useState(false)
  const [showEditStudent, setShowEditStudent] = useState(false)
  const [showEditTeacher, setShowEditTeacher] = useState(false)
  const [showEditCourse, setShowEditCourse] = useState(false)
  const [showEnrollStudents, setShowEnrollStudents] = useState(false)
  
  // Form states
  const [studentForm, setStudentForm] = useState({
    name: "",
    studentId: "",
    gender: "",
    dateOfBirth: "",
    contactInfo: "",
    enrollmentYear: ""
  })
  
  const [teacherForm, setTeacherForm] = useState({
    name: "",
    teacherId: "",
    contactInfo: "",
    department: ""
  })
  
  const [courseForm, setCourseForm] = useState({
    courseCode: "",
    courseName: "",
    description: "",
    credits: "",
    department: "",
    instructor: ""
  })

  const [enrollmentForm, setEnrollmentForm] = useState({
    courseId: "",
    studentId: ""
  })
  
  const [editingItem, setEditingItem] = useState<any>(null)

  // Function to load data from MySQL database
  const loadData = async () => {
    try {
      // Load students
      const studentsResponse = await fetch('/api/students')
      const studentsResult = await studentsResponse.json()
      if (studentsResult.success && studentsResult.data) {
        setStudents(studentsResult.data)
      }

      // Load teachers
      const teachersResponse = await fetch('/api/teachers')
      const teachersResult = await teachersResponse.json()
      if (teachersResult.success && teachersResult.data) {
        setTeachers(teachersResult.data)
      }

      // Load courses
      const coursesResponse = await fetch('/api/courses')
      const coursesResult = await coursesResponse.json()
      if (coursesResult.success && coursesResult.data) {
        setCourses(coursesResult.data)
      }
    } catch (error) {
      console.error('Error loading data:', error)
      // Fallback to sample data if database is not available
      const sampleStudents: Student[] = [
        {
          id: "1",
          name: "John Smith",
          studentId: "ST001",
          gender: "Male",
          dateOfBirth: "2002-05-15",
          contactInfo: "john.smith@email.com",
          enrollmentYear: "2023",
          gpa: 3.5
        },
        {
          id: "2",
          name: "Emily Johnson",
          studentId: "ST002",
          gender: "Female",
          dateOfBirth: "2001-08-22",
          contactInfo: "emily.johnson@email.com",
          enrollmentYear: "2022",
          gpa: 3.8
        },
      ]

      const sampleTeachers: Teacher[] = [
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
      ]

      const sampleCourses: Course[] = [
        {
          id: "1",
          courseCode: "CS101",
          courseName: "Introduction to Programming",
          description: "Basic programming concepts and algorithms",
          credits: 3,
          department: "Computer Science",
          instructor: "Dr. Johnson",
          students: ["ST001", "ST002"]
        },
        {
          id: "2",
          courseCode: "MATH101",
          courseName: "Calculus I",
          description: "Differential and integral calculus",
          credits: 4,
          department: "Mathematics",
          instructor: "Prof. Brown",
          students: ["ST001"]
        },
      ]

      setStudents(sampleStudents)
      setTeachers(sampleTeachers)
      setCourses(sampleCourses)
    }
  }

  // Load data from MySQL database
  useEffect(() => {
    loadData()
  }, [])

  // Remove localStorage persistence - now using MySQL
  // useEffect(() => {
  //   try { localStorage.setItem("classes", JSON.stringify(classes)) } catch {}
  // }, [classes])
  
  const handleAddStudent = async () => {
    if (!studentForm.name || !studentForm.studentId) {
      alert("Please fill in required fields")
      return
    }
    
    const newStudent: Student = {
      id: Date.now().toString(),
      ...studentForm,
      gpa: 0
    }
    
    try {
      // Save to MySQL database via API
      const response = await fetch('/api/students', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(newStudent),
      })
      
      const result = await response.json()
      
      if (result.success) {
        // Update local state
        setStudents(prev => [...prev, newStudent])
        
        // Create profile for new student
        const studentProfile = {
          id: newStudent.id,
          name: newStudent.name,
          studentId: newStudent.studentId,
          email: newStudent.contactInfo,
          role: "student",
          department: "General",
          enrollmentDate: newStudent.enrollmentYear,
          status: "active"
        }
        
        // Profile creation handled by database now
        console.log("Student profile created:", studentProfile)
        
        setStudentForm({
          name: "",
          studentId: "",
          gender: "",
          dateOfBirth: "",
          contactInfo: "",
          enrollmentYear: ""
        })
        setShowAddStudent(false)
        alert("Student added successfully!")
      } else {
        alert("Failed to add student: " + result.error)
      }
    } catch (error) {
      console.error("Error adding student:", error)
      alert("Error adding student. Please try again.")
    }
  }
  
  const handleAddTeacher = async () => {
    if (!teacherForm.name || !teacherForm.teacherId || !teacherForm.department) {
      alert("Please fill in required fields")
      return
    }
    
    const newTeacher: Teacher = {
      id: Date.now().toString(),
      ...teacherForm,
      courses: []
    }
    
    try {
      // Save to MySQL database via API
      const response = await fetch('/api/teachers', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(newTeacher),
      })
      
      const result = await response.json()
      
      if (result.success) {
        // Update local state
        setTeachers(prev => [...prev, newTeacher])
        
        // Create profile for new teacher
        const teacherProfile = {
          id: newTeacher.id,
          name: newTeacher.name,
          teacherId: newTeacher.teacherId,
          email: newTeacher.contactInfo,
          role: "teacher",
          department: newTeacher.department,
          hireDate: new Date().getFullYear().toString(),
          status: "active"
        }
        
        // Profile creation handled by database now
        console.log("Teacher profile created:", teacherProfile)
        
        setTeacherForm({
          name: "",
          teacherId: "",
          contactInfo: "",
          department: ""
        })
        setShowAddTeacher(false)
        alert("Teacher added successfully!")
      } else {
        alert("Failed to add teacher: " + result.error)
      }
    } catch (error) {
      console.error("Error adding teacher:", error)
      alert("Error adding teacher. Please try again.")
    }
  }
  
  const handleAddCourse = async () => {
    if (!courseForm.courseCode || !courseForm.courseName || !courseForm.department || !courseForm.instructor) {
      alert("Please fill in all required fields including instructor")
      return
    }
    
    const newCourse: Course = {
      id: Date.now().toString(),
      ...courseForm,
      credits: parseInt(courseForm.credits) || 3,
      students: [],
      status: "active"
    }
    
    try {
      // Save to MySQL database via API
      const response = await fetch('/api/courses', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(newCourse),
      })
      
      const result = await response.json()
      
      if (result.success) {
        // Update local state
        setCourses(prev => [...prev, newCourse])
        setCourseForm({
          courseCode: "",
          courseName: "",
          description: "",
          credits: "",
          department: "",
          instructor: ""
        })
        setShowAddCourse(false)
        alert("Course added successfully!")
      } else {
        alert("Failed to add course: " + result.error)
      }
    } catch (error) {
      console.error("Error adding course:", error)
      alert("Error adding course. Please try again.")
    }
  }

  const handleEnrollStudent = async () => {
    if (!enrollmentForm.courseId || !enrollmentForm.studentId) {
      alert("Please select both course and student to enroll.")
      return
    }

    try {
      const response = await fetch(`/api/courses/${enrollmentForm.courseId}/enroll`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ studentId: enrollmentForm.studentId }),
      })

      const result = await response.json()

      if (result.success) {
        // Refresh data from database to ensure consistency
        await loadData()
        
        alert("Student enrolled successfully!")
        setShowEnrollStudents(false)
        setEnrollmentForm({ courseId: "", studentId: "" })
      } else {
        alert("Failed to enroll student: " + result.error)
      }
    } catch (error) {
      console.error("Error enrolling student:", error)
      alert("Error enrolling student. Please try again.")
    }
  }
  
  const handleEditStudent = (student: Student) => {
    setEditingItem(student)
    setStudentForm({
      name: student.name,
      studentId: student.studentId,
      gender: student.gender,
      dateOfBirth: student.dateOfBirth,
      contactInfo: student.contactInfo,
      enrollmentYear: student.enrollmentYear
    })
    setShowEditStudent(true)
  }
  
  const handleEditTeacher = (teacher: Teacher) => {
    setEditingItem(teacher)
    setTeacherForm({
      name: teacher.name,
      teacherId: teacher.teacherId,
      contactInfo: teacher.contactInfo,
      department: teacher.department
    })
    setShowEditTeacher(true)
  }
  
  const handleEditCourse = (course: Course) => {
    setEditingItem(course)
    setCourseForm({
      courseCode: course.courseCode,
      courseName: course.courseName,
      description: course.description,
      credits: course.credits.toString(),
      department: course.department,
      instructor: course.instructor
    })
    setShowEditCourse(true)
  }
  
  const handleUpdateStudent = async () => {
    if (!editingItem) return
    
    try {
      // Update in MySQL database via API
      const response = await fetch(`/api/students/${editingItem.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(studentForm),
      })
      
      const result = await response.json()
      
      if (result.success) {
        // Update local state
        setStudents(prev => prev.map(s => 
          s.id === editingItem.id 
            ? { ...s, ...studentForm }
            : s
        ))
        setShowEditStudent(false)
        setEditingItem(null)
        alert("Student updated successfully!")
      } else {
        alert("Failed to update student: " + result.error)
      }
    } catch (error) {
      console.error("Error updating student:", error)
      alert("Error updating student. Please try again.")
    }
  }
  
  const handleUpdateTeacher = async () => {
    if (!editingItem) return
    
    try {
      // Update in MySQL database via API
      const response = await fetch(`/api/teachers/${editingItem.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(teacherForm),
      })
      
      const result = await response.json()
      
      if (result.success) {
        // Update local state
        setTeachers(prev => prev.map(t => 
          t.id === editingItem.id 
            ? { ...t, ...teacherForm }
            : t
        ))
        setShowEditTeacher(false)
        setEditingItem(null)
        alert("Teacher updated successfully!")
      } else {
        alert("Failed to update teacher: " + result.error)
      }
    } catch (error) {
      console.error("Error updating teacher:", error)
      alert("Error updating teacher. Please try again.")
    }
  }
  
  const handleUpdateCourse = async () => {
    if (!editingItem) return
    
    if (!courseForm.courseCode || !courseForm.courseName || !courseForm.department || !courseForm.instructor) {
      alert("Please fill in all required fields including instructor")
      return
    }
    
    try {
      // Update in MySQL database via API
      const response = await fetch(`/api/courses/${editingItem.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(courseForm),
      })
      
      const result = await response.json()
      
      if (result.success) {
        // Update local state
        setCourses(prev => prev.map(c => 
          c.id === editingItem.id 
            ? { ...c, ...courseForm, credits: parseInt(courseForm.credits) || 3 }
            : c
        ))
        setShowEditCourse(false)
        setEditingItem(null)
        alert("Course updated successfully!")
      } else {
        alert("Failed to update course: " + result.error)
      }
    } catch (error) {
      console.error("Error updating course:", error)
      alert("Error updating course. Please try again.")
    }
  }
  
  const handleDeleteStudent = async (studentId: string) => {
    if (confirm("Are you sure you want to delete this student?")) {
      try {
        const response = await fetch(`/api/students/${studentId}`, {
          method: 'DELETE',
        })
        
        const result = await response.json()
        
        if (result.success) {
          setStudents(prev => prev.filter(s => s.id !== studentId))
          alert("Student deleted successfully!")
        } else {
          alert("Failed to delete student: " + result.error)
        }
      } catch (error) {
        console.error("Error deleting student:", error)
        alert("Error deleting student. Please try again.")
      }
    }
  }
  
  const handleDeleteTeacher = async (teacherId: string) => {
    if (confirm("Are you sure you want to delete this teacher?")) {
      try {
        const response = await fetch(`/api/teachers/${teacherId}`, {
          method: 'DELETE',
        })
        
        const result = await response.json()
        
        if (result.success) {
          setTeachers(prev => prev.filter(t => t.id !== teacherId))
          alert("Teacher deleted successfully!")
        } else {
          alert("Failed to delete teacher: " + result.error)
        }
      } catch (error) {
        console.error("Error deleting teacher:", error)
        alert("Error deleting teacher. Please try again.")
      }
    }
  }
  
  const handleDeleteCourse = async (courseId: string) => {
    if (confirm("Are you sure you want to delete this course?")) {
      try {
        const response = await fetch(`/api/courses/${courseId}`, {
          method: 'DELETE',
        })
        
        const result = await response.json()
        
        if (result.success) {
          setCourses(prev => prev.filter(c => c.id !== courseId))
          alert("Course deleted successfully!")
        } else {
          alert("Failed to delete course: " + result.error)
        }
      } catch (error) {
        console.error("Error deleting course:", error)
        alert("Error deleting course. Please try again.")
      }
    }
  }

  // Course completion is handled by teachers in their dashboard
  
  const handleGenerateReport = (type: string, id: string) => {
    const doc = new jsPDF()
    
    switch (type) {
      case "student":
        const student = students.find(s => s.id === id)
        if (student) {
          // Student Report Header
          doc.setFontSize(20)
          doc.setTextColor(44, 62, 80)
          doc.text("Student Report", 105, 20, { align: "center" })
          
          doc.setFontSize(12)
          doc.setTextColor(52, 73, 94)
          doc.text("Personal Information", 20, 40)
          
          const studentData = [
            ["Name:", student.name],
            ["Student ID:", student.studentId],
            ["Gender:", student.gender],
            ["Date of Birth:", student.dateOfBirth],
            ["Contact Info:", student.contactInfo],
            ["Enrollment Year:", student.enrollmentYear],
            ["GPA:", student.gpa.toString()]
          ]
          
          autoTable(doc, {
            startY: 50,
            head: [["Field", "Value"]],
            body: studentData,
            theme: "grid",
            headStyles: { fillColor: [44, 62, 80] },
            styles: { fontSize: 10 }
          })
        }
        break
        
      case "course":
        const course = courses.find(c => c.id === id)
        if (course) {
          doc.setFontSize(20)
          doc.setTextColor(44, 62, 80)
          doc.text("Course Report", 105, 20, { align: "center" })
          
          doc.setFontSize(12)
          doc.setTextColor(52, 73, 94)
          doc.text("Course Information", 20, 40)
          
          const courseData = [
            ["Course Code:", course.courseCode],
            ["Course Name:", course.courseName],
            ["Description:", course.description],
            ["Department:", course.department],
            ["Credits:", course.credits.toString()],
            ["Instructor:", course.instructor],
            ["Students Enrolled:", course.students.length.toString()]
          ]
          
          autoTable(doc, {
            startY: 50,
            head: [["Field", "Value"]],
            body: courseData,
            theme: "grid",
            headStyles: { fillColor: [44, 62, 80] },
            styles: { fontSize: 10 }
          })
        }
        break
    }
    
    doc.save(`${type}-report.pdf`)
  }

  const stats = [
    {
      title: "Total Students",
      value: students.length,
      icon: UsersIcon,
      color: "from-violet-500 to-indigo-500",
    },
    {
      title: "Total Teachers",
      value: teachers.length,
      icon: GraduationCap,
      color: "from-emerald-500 to-teal-500",
    },
    {
      title: "Total Courses",
      value: courses.length,
      icon: BookOpen,
      color: "from-sky-500 to-cyan-500",
    },
  ]
  const { resolvedTheme, setTheme } = useTheme()

  return (
    <SidebarProvider>
      <Sidebar variant="inset" collapsible="icon" className="glass">
        <SidebarHeader className="px-3 py-3">
          <div className="flex items-center gap-2">
            <div className="icon-pill size-8 rounded-lg flex items-center justify-center text-white shadow-md animate-pulse-slow">
              <LayoutDashboard className="size-4" />
            </div>
            <div>
              <div className="text-sm font-semibold gradient-text">School Admin</div>
              <div className="text-xs text-muted-foreground">Dashboard</div>
            </div>
          </div>
        </SidebarHeader>
        <SidebarContent>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton isActive={activeTab === "overview"} onClick={() => setActiveTab("overview")}>
                <LayoutDashboard />
                <span>Overview</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton isActive={activeTab === "students"} onClick={() => setActiveTab("students")}>
                <UsersIcon />
                <span>Students</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton isActive={activeTab === "teachers"} onClick={() => setActiveTab("teachers")}>
                <GraduationCap />
                <span>Teachers</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton isActive={activeTab === "courses"} onClick={() => setActiveTab("courses")}>
                <BookOpen />
                <span>Courses</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton isActive={activeTab === "reports"} onClick={() => setActiveTab("reports")}>
                <FileText />
                <span>Reports</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton isActive={activeTab === "analytics"} onClick={() => setActiveTab("analytics")}>
                <BarChart3 />
                <span>Analytics</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton isActive={activeTab === "notifications"} onClick={() => setActiveTab("notifications")}>
                <Bell />
                <span>Notifications</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton isActive={activeTab === "calendar"} onClick={() => setActiveTab("calendar")}>
                <Calendar />
                <span>Calendar</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarSeparator />
            <SidebarMenuItem>
              <SidebarMenuButton isActive={activeTab === "settings"} onClick={() => setActiveTab("settings")}>
                <Cog />
                <span>Settings</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarContent>
        <SidebarFooter className="px-2">
          <SidebarTrigger className="w-full" />
        </SidebarFooter>
        <SidebarRail />
      </Sidebar>
      <SidebarInset>
        <div className="min-h-screen">
          <header className="sticky top-0 z-30 glass border-b">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex justify-between items-center py-4">
                <div>
                  <h1 className="text-2xl font-bold gradient-text">Admin Dashboard</h1>
                  <p className="text-sm text-gray-600">Welcome back, {user?.name}</p>
                </div>
                <div className="flex items-center gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
                  >
                    {resolvedTheme === "dark" ? <Sun className="size-4" /> : <Moon className="size-4" />}
                  </Button>
                  <Button onClick={logout} variant="outline" size="sm">
                    <LogOut className="w-4 h-4 mr-2" />
                    Logout
                  </Button>
                </div>
              </div>
            </div>
          </header>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-10">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="students">Students</TabsTrigger>
            <TabsTrigger value="teachers">Teachers</TabsTrigger>
            <TabsTrigger value="courses">Courses</TabsTrigger>
            <TabsTrigger value="reports">Reports</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
            <TabsTrigger value="notifications">Notifications</TabsTrigger>
            <TabsTrigger value="calendar">Calendar</TabsTrigger>
            <TabsTrigger value="settings">Settings</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {stats.map((stat, index) => (
                <Card key={index}>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                        <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
                      </div>
                          <div className={`size-10 rounded-xl text-white grid place-items-center soft-shadow bg-gradient-to-br ${stat.color}`}>
                            <stat.icon className="size-5" />
                          </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Recent Students</CardTitle>
                  <CardDescription>Latest student enrollments</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {(students || []).slice(0, 3).map((student) => (
                      <div key={student.id} className="flex items-center justify-between">
                        <div>
                          <p className="font-medium">{student.name}</p>
                          <p className="text-sm text-gray-600">{student.studentId}</p>
                        </div>
                        <Badge variant="secondary">{student.enrollmentYear}</Badge>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Course Distribution</CardTitle>
                  <CardDescription>Courses by department</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {(courses || []).map((course) => (
                      <div key={course.id} className="flex items-center justify-between">
                        <div>
                          <p className="font-medium">{course.courseName}</p>
                          <p className="text-sm text-gray-600">{course.courseCode}</p>
                        </div>
                        <Badge>{course.credits} Credits</Badge>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="students" className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold">Student Management</h2>
              <Dialog open={showAddStudent} onOpenChange={setShowAddStudent}>
                <DialogTrigger asChild>
                  <Button>
                    <Plus className="w-4 h-4 mr-2" />
                    Add Student
                  </Button>
                </DialogTrigger>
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
                        value={studentForm.name}
                        onChange={(e) => setStudentForm(prev => ({ ...prev, name: e.target.value }))}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="studentId">Student ID</Label>
                      <Input 
                        id="studentId" 
                        placeholder="Enter student ID" 
                        value={studentForm.studentId}
                        onChange={(e) => setStudentForm(prev => ({ ...prev, studentId: e.target.value }))}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="gender">Gender</Label>
                      <Select value={studentForm.gender} onValueChange={(value) => setStudentForm(prev => ({ ...prev, gender: value }))}>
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
                        value={studentForm.dateOfBirth}
                        onChange={(e) => setStudentForm(prev => ({ ...prev, dateOfBirth: e.target.value }))}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="contact">Contact Info</Label>
                      <Input 
                        id="contact" 
                        placeholder="Email or phone" 
                        value={studentForm.contactInfo}
                        onChange={(e) => setStudentForm(prev => ({ ...prev, contactInfo: e.target.value }))}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="enrollmentYear">Enrollment Year</Label>
                      <Input 
                        id="enrollmentYear" 
                        placeholder="2024" 
                        value={studentForm.enrollmentYear}
                        onChange={(e) => setStudentForm(prev => ({ ...prev, enrollmentYear: e.target.value }))}
                      />
                    </div>
                    <Button className="w-full" onClick={handleAddStudent}>Add Student</Button>
                  </div>
                </DialogContent>
              </Dialog>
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
                    {(students || []).map((student) => (
                      <TableRow key={student.id}>
                        <TableCell className="font-medium">{student.studentId}</TableCell>
                        <TableCell>{student.name}</TableCell>
                        <TableCell>{student.gender}</TableCell>
                        <TableCell>{student.enrollmentYear}</TableCell>
                        <TableCell>{student.gpa}</TableCell>
                        <TableCell>
                          <div className="flex gap-2">
                            <Button size="sm" variant="outline" onClick={() => handleEditStudent(student)}>
                              <Edit className="w-3 h-3" />
                            </Button>
                            <Button size="sm" variant="outline" onClick={() => handleDeleteStudent(student.id)}>
                              <Trash2 className="w-3 h-3" />
                            </Button>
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
              <Dialog open={showAddTeacher} onOpenChange={setShowAddTeacher}>
                <DialogTrigger asChild>
                  <Button>
                    <Plus className="w-4 h-4 mr-2" />
                    Add Teacher
                  </Button>
                </DialogTrigger>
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
                        value={teacherForm.name}
                        onChange={(e) => setTeacherForm(prev => ({ ...prev, name: e.target.value }))}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="teacherId">Teacher ID</Label>
                      <Input 
                        id="teacherId" 
                        placeholder="Enter teacher ID" 
                        value={teacherForm.teacherId}
                        onChange={(e) => setTeacherForm(prev => ({ ...prev, teacherId: e.target.value }))}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="department">Department</Label>
                      <Input 
                        id="department" 
                        placeholder="Enter department" 
                        value={teacherForm.department}
                        onChange={(e) => setTeacherForm(prev => ({ ...prev, department: e.target.value }))}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="contact">Contact Info</Label>
                      <Input 
                        id="contact" 
                        placeholder="Email or phone" 
                        value={teacherForm.contactInfo}
                        onChange={(e) => setTeacherForm(prev => ({ ...prev, contactInfo: e.target.value }))}
                      />
                    </div>
                    <Button className="w-full" onClick={handleAddTeacher}>Add Teacher</Button>
                  </div>
                </DialogContent>
              </Dialog>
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
                    {(teachers || []).map((teacher) => (
                      <TableRow key={teacher.id}>
                        <TableCell className="font-medium">{teacher.teacherId}</TableCell>
                        <TableCell>{teacher.name}</TableCell>
                        <TableCell>{teacher.department}</TableCell>
                        <TableCell>{teacher.contactInfo}</TableCell>
                        <TableCell>
                          <div className="flex gap-1">
                            {(teacher.courses || []).map((course) => (
                              <Badge key={course} variant="secondary" className="text-xs">
                                {course}
                              </Badge>
                            ))}
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex gap-2">
                            <Button size="sm" variant="outline" onClick={() => handleEditTeacher(teacher)}>
                              <Edit className="w-3 h-3" />
                            </Button>
                            <Button size="sm" variant="outline" onClick={() => handleDeleteTeacher(teacher.id)}>
                              <Trash2 className="w-3 h-3" />
                            </Button>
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
              <div className="flex gap-2">
                <Dialog open={showEnrollStudents} onOpenChange={setShowEnrollStudents}>
                  <DialogTrigger asChild>
                    <Button variant="outline">
                      <Users className="w-4 h-4 mr-2" />
                      Enroll Students
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-md">
                    <DialogHeader>
                      <DialogTitle>Enroll Students in Course</DialogTitle>
                      <DialogDescription>Select a course and students to enroll.</DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4">
                      <div className="space-y-2">
                        <Label htmlFor="enrollCourse">Course</Label>
                        <Select value={enrollmentForm.courseId} onValueChange={(value) => setEnrollmentForm(prev => ({ ...prev, courseId: value }))}>
                          <SelectTrigger>
                            <SelectValue placeholder="Select course" />
                          </SelectTrigger>
                          <SelectContent>
                            {(courses || []).map(course => (
                              <SelectItem key={course.id} value={course.id}>
                                {course.courseName} ({course.courseCode})
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="enrollStudents">Students</Label>
                        <Select value={enrollmentForm.studentId} onValueChange={(value) => setEnrollmentForm(prev => ({ ...prev, studentId: value }))}>
                          <SelectTrigger>
                            <SelectValue placeholder="Select student" />
                          </SelectTrigger>
                          <SelectContent>
                            {(students || []).map(student => (
                              <SelectItem key={student.id} value={student.id}>
                                {student.name} ({student.studentId})
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      <Button className="w-full" onClick={handleEnrollStudent}>Enroll Student</Button>
                    </div>
                  </DialogContent>
                </Dialog>
                <Dialog open={showAddCourse} onOpenChange={setShowAddCourse}>
                  <DialogTrigger asChild>
                    <Button>
                      <Plus className="w-4 h-4 mr-2" />
                      Add Course
                    </Button>
                  </DialogTrigger>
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
                          placeholder="Enter course code" 
                          value={courseForm.courseCode}
                          onChange={(e) => setCourseForm(prev => ({ ...prev, courseCode: e.target.value }))}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="courseName">Course Name</Label>
                        <Input 
                          id="courseName" 
                          placeholder="Enter course name" 
                          value={courseForm.courseName}
                          onChange={(e) => setCourseForm(prev => ({ ...prev, courseName: e.target.value }))}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="description">Description</Label>
                        <Input 
                          id="description" 
                          placeholder="Enter course description" 
                          value={courseForm.description}
                          onChange={(e) => setCourseForm(prev => ({ ...prev, description: e.target.value }))}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="credits">Credits</Label>
                        <Input 
                          id="credits" 
                          type="number" 
                          placeholder="3" 
                          value={courseForm.credits}
                          onChange={(e) => setCourseForm(prev => ({ ...prev, credits: e.target.value }))}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="department">Department</Label>
                        <Input 
                          id="department" 
                          placeholder="Enter department" 
                          value={courseForm.department}
                          onChange={(e) => setCourseForm(prev => ({ ...prev, department: e.target.value }))}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="instructor">Instructor</Label>
                        <Select value={courseForm.instructor} onValueChange={(value) => setCourseForm(prev => ({ ...prev, instructor: value }))}>
                          <SelectTrigger>
                            <SelectValue placeholder="Select instructor" />
                          </SelectTrigger>
                          <SelectContent>
                            {(teachers || []).map(teacher => (
                              <SelectItem key={teacher.id} value={teacher.name}>
                                {teacher.name} ({teacher.teacherId})
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      <Button className="w-full" onClick={handleAddCourse}>Add Course</Button>
                    </div>
                  </DialogContent>
                </Dialog>
              </div>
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
                      <TableHead>Description</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {(courses || []).map((course) => (
                      <TableRow key={course.id}>
                        <TableCell className="font-medium">{course.courseCode}</TableCell>
                        <TableCell>{course.courseName}</TableCell>
                        <TableCell>{course.department}</TableCell>
                        <TableCell>{course.credits}</TableCell>
                        <TableCell className="max-w-xs truncate">{course.description}</TableCell>
                        <TableCell>
                          <div className="flex gap-2">
                            <Button size="sm" variant="outline" onClick={() => handleEditCourse(course)}>
                              <Edit className="w-3 h-3" />
                            </Button>
                            <Button size="sm" variant="outline" onClick={() => handleDeleteCourse(course.id)}>
                              <Trash2 className="w-3 h-3" />
                            </Button>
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
                  <CardTitle>Student Reports</CardTitle>
                  <CardDescription>Generate student-specific reports</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select student" />
                      </SelectTrigger>
                      <SelectContent>
                        {(students || []).map((student) => (
                          <SelectItem key={student.id} value={student.id}>
                            {student.name} ({student.studentId})
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <Button className="w-full" onClick={() => handleGenerateReport("student", "1")}>Generate Report</Button>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Course Reports</CardTitle>
                  <CardDescription>Generate course enrollment reports</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select course" />
                      </SelectTrigger>
                      <SelectContent>
                        {(courses || []).map((course) => (
                          <SelectItem key={course.id} value={course.id}>
                            {course.courseName} ({course.courseCode})
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <Button className="w-full" onClick={() => handleGenerateReport("course", "1")}>Generate Report</Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="analytics" className="space-y-6">
            <AnalyticsDashboard />
          </TabsContent>

          <TabsContent value="notifications" className="space-y-6">
            <NotificationCenter userId={user?.id || "admin"} userRole="admin" />
          </TabsContent>

          <TabsContent value="calendar" className="space-y-6">
            <CalendarWidget userId={user?.id || "admin"} userRole="admin" />
          </TabsContent>

          <TabsContent value="settings" className="space-y-6">
            <SettingsPanel userId={user?.id || "admin"} userRole="admin" />
          </TabsContent>
        </Tabs>
          </div>
        </div>
      </SidebarInset>
      {/* Edit Student Dialog */}
      <Dialog open={showEditStudent} onOpenChange={setShowEditStudent}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Edit Student</DialogTitle>
            <DialogDescription>Update student information.</DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="edit-studentName">Full Name</Label>
              <Input 
                id="edit-studentName" 
                placeholder="Enter student name" 
                value={studentForm.name}
                onChange={(e) => setStudentForm(prev => ({ ...prev, name: e.target.value }))}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-studentId">Student ID</Label>
              <Input 
                id="edit-studentId" 
                placeholder="Enter student ID" 
                value={studentForm.studentId}
                onChange={(e) => setStudentForm(prev => ({ ...prev, studentId: e.target.value }))}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-gender">Gender</Label>
              <Select value={studentForm.gender} onValueChange={(value) => setStudentForm(prev => ({ ...prev, gender: value }))}>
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
              <Label htmlFor="edit-dob">Date of Birth</Label>
              <Input 
                id="edit-dob" 
                type="date" 
                value={studentForm.dateOfBirth}
                onChange={(e) => setStudentForm(prev => ({ ...prev, dateOfBirth: e.target.value }))}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-contact">Contact Info</Label>
              <Input 
                id="edit-contact" 
                placeholder="Email or phone" 
                value={studentForm.contactInfo}
                onChange={(e) => setStudentForm(prev => ({ ...prev, contactInfo: e.target.value }))}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-enrollmentYear">Enrollment Year</Label>
              <Input 
                id="edit-enrollmentYear" 
                placeholder="2024" 
                value={studentForm.enrollmentYear}
                onChange={(e) => setStudentForm(prev => ({ ...prev, enrollmentYear: e.target.value }))}
              />
            </div>
            <div className="flex gap-2">
              <Button className="flex-1" onClick={handleUpdateStudent}>Update Student</Button>
              <Button variant="outline" className="flex-1" onClick={() => setShowEditStudent(false)}>Cancel</Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Edit Teacher Dialog */}
      <Dialog open={showEditTeacher} onOpenChange={setShowEditTeacher}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Edit Teacher</DialogTitle>
            <DialogDescription>Update teacher information.</DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="edit-teacherName">Full Name</Label>
              <Input 
                id="edit-teacherName" 
                placeholder="Enter teacher name" 
                value={teacherForm.name}
                onChange={(e) => setTeacherForm(prev => ({ ...prev, name: e.target.value }))}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-teacherId">Teacher ID</Label>
              <Input 
                id="edit-teacherId" 
                placeholder="Enter teacher ID" 
                value={teacherForm.teacherId}
                onChange={(e) => setTeacherForm(prev => ({ ...prev, teacherId: e.target.value }))}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-department">Department</Label>
              <Input 
                id="edit-department" 
                placeholder="Enter department" 
                value={teacherForm.department}
                onChange={(e) => setTeacherForm(prev => ({ ...prev, department: e.target.value }))}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-contact">Contact Info</Label>
              <Input 
                id="edit-contact" 
                placeholder="Email or phone" 
                value={teacherForm.contactInfo}
                onChange={(e) => setTeacherForm(prev => ({ ...prev, contactInfo: e.target.value }))}
              />
            </div>
            <div className="flex gap-2">
              <Button className="flex-1" onClick={handleUpdateTeacher}>Update Teacher</Button>
              <Button variant="outline" className="flex-1" onClick={() => setShowEditTeacher(false)}>Cancel</Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Edit Course Dialog */}
      <Dialog open={showEditCourse} onOpenChange={setShowEditCourse}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Edit Course</DialogTitle>
            <DialogDescription>Update course information.</DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="edit-courseCode">Course Code</Label>
              <Input 
                id="edit-courseCode" 
                placeholder="Enter course code" 
                value={courseForm.courseCode}
                onChange={(e) => setCourseForm(prev => ({ ...prev, courseCode: e.target.value }))}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-courseName">Course Name</Label>
              <Input 
                id="edit-courseName" 
                placeholder="Enter course name" 
                value={courseForm.courseName}
                onChange={(e) => setCourseForm(prev => ({ ...prev, courseName: e.target.value }))}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-description">Description</Label>
              <Input 
                id="edit-description" 
                placeholder="Enter course description" 
                value={courseForm.description}
                onChange={(e) => setCourseForm(prev => ({ ...prev, description: e.target.value }))}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-credits">Credits</Label>
              <Input 
                id="edit-credits" 
                type="number" 
                placeholder="3" 
                value={courseForm.credits}
                onChange={(e) => setCourseForm(prev => ({ ...prev, credits: e.target.value }))}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-department">Department</Label>
              <Input 
                id="edit-department" 
                placeholder="Enter department" 
                value={courseForm.department}
                onChange={(e) => setCourseForm(prev => ({ ...prev, department: e.target.value }))}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-instructor">Instructor</Label>
              <Select value={courseForm.instructor} onValueChange={(value) => setCourseForm(prev => ({ ...prev, instructor: value }))}>
                <SelectTrigger>
                  <SelectValue placeholder="Select instructor" />
                </SelectTrigger>
                <SelectContent>
                  {(teachers || []).map(teacher => (
                    <SelectItem key={teacher.id} value={teacher.name}>
                      {teacher.name} ({teacher.teacherId})
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="flex gap-2">
              <Button className="flex-1" onClick={handleUpdateCourse}>Update Course</Button>
              <Button variant="outline" className="flex-1" onClick={() => setShowEditCourse(false)}>Cancel</Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </SidebarProvider>
  )
}
