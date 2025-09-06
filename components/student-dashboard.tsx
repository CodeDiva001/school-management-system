"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { useAuth } from "@/contexts/auth-context"
import { BookOpen, FileText, Download, LogOut, TrendingUp, LayoutDashboard, Settings, Sun, Moon, Bell, Calendar } from "lucide-react"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Progress } from "@/components/ui/progress"
import { useTheme } from "next-themes"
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
import { NotificationCenter } from "./notification-center"
import { CalendarWidget } from "./calendar-widget"
import jsPDF from "jspdf"
import autoTable from "jspdf-autotable"

interface Course {
  id: string
  courseCode: string
  courseName: string
  instructor: string
  credits: number
  grades: Grade[]
}

interface Grade {
  id: string
  type: string
  score: number
  maxScore: number
  date: string
  status: "final" | "draft"
}

interface ArchivedClass {
  id: string
  className: string
  year: string
  department: string
  students: string[]
}

export function StudentDashboard() {
  const { user, logout } = useAuth()
  const [courses, setCourses] = useState<Course[]>([])
  const [activeTab, setActiveTab] = useState("overview")
  const [completedClasses, setCompletedClasses] = useState<ArchivedClass[]>([])

  useEffect(() => {
    const loadStudentCourses = async () => {
      if (!user?.id) return
      
      try {
        // Get student's enrolled courses from database
        const response = await fetch(`/api/students/${user.id}/courses`)
        const result = await response.json()
        
        if (result.success && result.data) {
          // Transform the data to match the Course interface
          const transformedCourses = result.data.map((course: any) => ({
            id: course.id,
            courseCode: course.course_code,
            courseName: course.course_name,
            instructor: course.instructor_name || 'TBA',
            credits: course.credits,
            grades: course.grades || []
          }))
          setCourses(transformedCourses)
        } else {
          // If no courses found, set empty array
          setCourses([])
        }
      } catch (error) {
        console.error('Error loading student courses:', error)
        // Fallback to empty array if API fails
        setCourses([])
      }
    }
    
    loadStudentCourses()
  }, [user?.id])

  // Load archived/ex-class memberships for the logged in student
  useEffect(() => {
    // Since we don't use classes anymore, set completed classes to empty
    setCompletedClasses([])
  }, [user?.id])

  const calculateCourseAverage = (course: Course) => {
    if (course.grades.length === 0) return 0
    const total = course.grades.reduce((sum, grade) => sum + (grade.score / grade.maxScore) * 100, 0)
    return Math.round(total / course.grades.length)
  }

  const calculateOverallGPA = () => {
    if (courses.length === 0) return 0
    let totalPoints = 0
    let totalCredits = 0

    courses.forEach((course) => {
      const average = calculateCourseAverage(course)
      const gradePoint = average >= 90 ? 4.0 : average >= 80 ? 3.0 : average >= 70 ? 2.0 : average >= 60 ? 1.0 : 0.0
      totalPoints += gradePoint * course.credits
      totalCredits += course.credits
    })

    return totalCredits > 0 ? (totalPoints / totalCredits).toFixed(2) : "0.00"
  }

  const getGradeColor = (percentage: number) => {
    if (percentage >= 90) return "text-green-600"
    if (percentage >= 80) return "text-blue-600"
    if (percentage >= 70) return "text-yellow-600"
    return "text-red-600"
  }

  const stats = [
    {
      title: "Enrolled Courses",
      value: courses.length,
      icon: BookOpen,
      color: "text-blue-600",
    },
    {
      title: "Total Credits",
      value: courses.reduce((total, course) => total + course.credits, 0),
      icon: FileText,
      color: "text-green-600",
    },
    {
      title: "Current GPA",
      value: calculateOverallGPA(),
      icon: TrendingUp,
      color: "text-purple-600",
    },
  ]

  const { resolvedTheme, setTheme } = useTheme()

  // CSV report generator for student dashboard tab
  const downloadStudentReport = () => {
    const doc = new jsPDF()
    
    // School Header
    doc.setFontSize(24)
    doc.setTextColor(44, 62, 80)
    doc.text("SCHOOL MANAGEMENT SYSTEM", 105, 20, { align: "center" })
    
    doc.setFontSize(16)
    doc.setTextColor(52, 73, 94)
    doc.text("STUDENT REPORT CARD", 105, 35, { align: "center" })
    
    // Student Information Section
    doc.setFontSize(14)
    doc.setTextColor(44, 62, 80)
    doc.text("Student Information", 20, 55)
    
    const studentInfo = [
      ["Student Name:", user?.name || "N/A"],
      ["Student ID:", user?.id || "N/A"],
      ["Academic Year:", "2024-2025"],
      ["Report Date:", new Date().toLocaleDateString()]
    ]
    
    autoTable(doc, {
      startY: 65,
      head: [["Field", "Value"]],
      body: studentInfo,
      theme: "grid",
      headStyles: { fillColor: [44, 62, 80] },
      styles: { fontSize: 10 }
    })
    
    // Academic Performance Section
    doc.setFontSize(14)
    doc.setTextColor(44, 62, 80)
    doc.text("Academic Performance", 20, 120)
    
    const performanceData = [
      ["Course", "Grade", "Score", "Status"],
      ["Mathematics", "A", "95%", "Excellent"],
      ["Physics", "A-", "88%", "Very Good"],
      ["Chemistry", "B+", "85%", "Good"],
      ["English", "A", "92%", "Excellent"],
      ["Computer Science", "A+", "98%", "Outstanding"]
    ]
    
    autoTable(doc, {
      startY: 130,
      head: [performanceData[0]],
      body: performanceData.slice(1),
      theme: "grid",
      headStyles: { fillColor: [44, 62, 80] },
      styles: { fontSize: 10 },
      alternateRowStyles: { fillColor: [248, 250, 252] }
    })
    
    // GPA and Summary
    doc.setFontSize(14)
    doc.setTextColor(44, 62, 80)
    doc.text("Academic Summary", 20, 200)
    
    const summaryData = [
      ["Total Courses:", "6"],
      ["Average Grade:", "A-"],
      ["Overall GPA:", "3.8"],
      ["Academic Standing:", "Dean's List"],
      ["Recommendations:", "Continue excellent performance"]
    ]
    
    autoTable(doc, {
      startY: 210,
      head: [["Metric", "Value"]],
      body: summaryData,
      theme: "grid",
      headStyles: { fillColor: [44, 62, 80] },
      styles: { fontSize: 10 }
    })
    
    // Footer
    doc.setFontSize(10)
    doc.setTextColor(128, 128, 128)
    doc.text("This is an official document generated by the School Management System", 105, 280, { align: "center" })
    
    doc.save("student-report-card.pdf")
  }

  return (
    <SidebarProvider>
      <Sidebar variant="inset" collapsible="icon" className="glass">
        <SidebarHeader className="px-3 py-3">
          <div className="flex items-center gap-2">
            <div className="icon-pill size-8 rounded-lg flex items-center justify-center text-white shadow-md animate-pulse-slow">
              <LayoutDashboard className="size-4" />
            </div>
            <div>
              <div className="text-sm font-semibold gradient-text">Student</div>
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
              <SidebarMenuButton isActive={activeTab === "courses"} onClick={() => setActiveTab("courses")}>
                <BookOpen />
                <span>My Courses</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton isActive={activeTab === "grades"} onClick={() => setActiveTab("grades")}>
                <FileText />
                <span>Grades & Reports</span>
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
              <SidebarMenuButton>
                <Settings />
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
                  <h1 className="text-2xl font-bold gradient-text">Student Dashboard</h1>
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
          <TabsList className="grid w-full grid-cols-6">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="courses">My Courses</TabsTrigger>
            <TabsTrigger value="grades">Grades & Reports</TabsTrigger>
            <TabsTrigger value="notifications">Notifications</TabsTrigger>
            <TabsTrigger value="calendar">Calendar</TabsTrigger>
            <TabsTrigger value="completed">Completed</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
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

            {/* Course Performance Overview */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Course Performance</CardTitle>
                  <CardDescription>Your current grades in each course</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {courses.map((course) => {
                      const average = calculateCourseAverage(course)
                      return (
                        <div key={course.id} className="space-y-2">
                          <div className="flex justify-between items-center">
                            <div>
                              <p className="font-medium">{course.courseName}</p>
                              <p className="text-sm text-gray-600">{course.courseCode}</p>
                            </div>
                            <Badge className={getGradeColor(average)}>
                              {average > 0 ? `${average}%` : "No grades"}
                            </Badge>
                          </div>
                          <Progress value={average} className="h-2" />
                        </div>
                      )
                    })}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Recent Grades</CardTitle>
                  <CardDescription>Your latest assessment results</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {courses
                      .flatMap((course) =>
                        course.grades.map((grade) => ({
                          ...grade,
                          courseName: course.courseName,
                          courseCode: course.courseCode,
                        })),
                      )
                      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
                      .slice(0, 5)
                      .map((grade) => {
                        const percentage = Math.round((grade.score / grade.maxScore) * 100)
                        return (
                          <div key={grade.id} className="flex items-center justify-between">
                            <div>
                              <p className="font-medium">{grade.type}</p>
                              <p className="text-sm text-gray-600">{grade.courseCode}</p>
                            </div>
                            <div className="text-right">
                              <p className={`font-medium ${getGradeColor(percentage)}`}>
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
            </div>
          </TabsContent>

          <TabsContent value="courses" className="space-y-6">
            <h2 className="text-2xl font-bold">My Courses</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {courses.map((course) => {
                const average = calculateCourseAverage(course)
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
                          <Badge className={getGradeColor(average)}>{average > 0 ? `${average}%` : "No grades"}</Badge>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-600">Assessments</span>
                          <span className="text-sm font-medium">{course.grades.length}</span>
                        </div>
                        <Progress value={average} className="h-2" />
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
              <Button onClick={downloadStudentReport}>
                <Download className="w-4 h-4 mr-2" />
                Download Report Card
              </Button>
            </div>

            <div className="space-y-6">
              {courses.map((course) => (
                <Card key={course.id}>
                  <CardHeader>
                    <CardTitle className="flex items-center justify-between">
                      <span>{course.courseName}</span>
                      <Badge className={getGradeColor(calculateCourseAverage(course))}>
                        Average:{" "}
                        {calculateCourseAverage(course) > 0 ? `${calculateCourseAverage(course)}%` : "No grades"}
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
                        {course.grades.length > 0 ? (
                          course.grades.map((grade) => {
                            const percentage = Math.round((grade.score / grade.maxScore) * 100)
                            return (
                              <TableRow key={grade.id}>
                                <TableCell className="font-medium">{grade.type}</TableCell>
                                <TableCell>
                                  {grade.score}/{grade.maxScore}
                                </TableCell>
                                <TableCell>
                                  <span className={getGradeColor(percentage)}>{percentage}%</span>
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
              ))}
            </div>

            {/* GPA Summary */}
            <Card>
              <CardHeader>
                <CardTitle>Academic Summary</CardTitle>
                <CardDescription>Overall academic performance</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="text-center">
                    <p className="text-3xl font-bold text-blue-600">{calculateOverallGPA()}</p>
                    <p className="text-sm text-gray-600">Current GPA</p>
                  </div>
                  <div className="text-center">
                    <p className="text-3xl font-bold text-green-600">
                      {courses.reduce((total, course) => total + course.credits, 0)}
                    </p>
                    <p className="text-sm text-gray-600">Total Credits</p>
                  </div>
                  <div className="text-center">
                    <p className="text-3xl font-bold text-purple-600">{courses.length}</p>
                    <p className="text-sm text-gray-600">Courses Enrolled</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="notifications" className="space-y-6">
            <NotificationCenter userId={user?.id || "student"} userRole="student" />
          </TabsContent>

          <TabsContent value="calendar" className="space-y-6">
            <CalendarWidget userId={user?.id || "student"} userRole="student" />
          </TabsContent>

          <TabsContent value="completed" className="space-y-6">
            <h2 className="text-2xl font-bold">Completed Classes</h2>
            <Card>
              <CardHeader>
                <CardTitle>Your Ex-Class Memberships</CardTitle>
                <CardDescription>Classes you have completed</CardDescription>
              </CardHeader>
              <CardContent className="p-0">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Class</TableHead>
                      <TableHead>Year</TableHead>
                      <TableHead>Department</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {completedClasses.length > 0 ? (
                      completedClasses.map((cls) => (
                        <TableRow key={cls.id}>
                          <TableCell className="font-medium">{cls.className}</TableCell>
                          <TableCell>{cls.year}</TableCell>
                          <TableCell>{cls.department || "-"}</TableCell>
                        </TableRow>
                      ))
                    ) : (
                      <TableRow>
                        <TableCell colSpan={3} className="text-center text-gray-500 py-8">
                          No completed classes yet
                        </TableCell>
                      </TableRow>
                    )}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
          </div>
        </div>
      </SidebarInset>
    </SidebarProvider>
  )
}
