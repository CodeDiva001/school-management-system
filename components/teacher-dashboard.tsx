"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { useAuth } from "@/contexts/auth-context"
import { BookOpen, Users, FileText, LogOut, Save, Edit, LayoutDashboard, Settings, Sun, Moon, Bell, Calendar, Plus, X, Check } from "lucide-react"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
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
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { NotificationCenter } from "./notification-center"
import { CalendarWidget } from "./calendar-widget"

interface Course {
  id: string
  courseCode: string
  courseName: string
  students: Student[]
}

interface Student {
  id: string
  name: string
  studentId: string
  grades: Grade[]
}

interface Grade {
  id: string
  studentId: string
  courseId: string
  type: string
  score: number
  maxScore: number
  status: "draft" | "final"
}

export function TeacherDashboard() {
  const { user, logout } = useAuth()
  const [courses, setCourses] = useState<Course[]>([])
  const [selectedCourse, setSelectedCourse] = useState<string>("")
  const [grades, setGrades] = useState<Grade[]>([])
  const [activeTab, setActiveTab] = useState("courses")
  
  // Grade management state
  const [showAddGrade, setShowAddGrade] = useState(false)
  const [editingGrades, setEditingGrades] = useState<{[key: string]: Grade}>({})
  const [newGrades, setNewGrades] = useState<{[key: string]: Grade}>({})
  const [gradeForm, setGradeForm] = useState({
    type: "",
    score: "",
    maxScore: "",
    status: "draft" as "draft" | "final"
  })

  useEffect(() => {
    const loadTeacherCourses = async () => {
      if (!user?.id) return
      
      try {
        // Get teacher's assigned courses from database
        const response = await fetch(`/api/teachers/${user.id}/courses`)
        const result = await response.json()
        
        if (result.success && result.data) {
          // Transform the data to match the Course interface
          const transformedCourses = result.data.map((course: any) => ({
            id: course.id,
            courseCode: course.course_code,
            courseName: course.course_name,
            students: course.students || []
          }))
          setCourses(transformedCourses)
          
          // Select first course by default
          if (transformedCourses.length > 0 && !selectedCourse) {
            setSelectedCourse(transformedCourses[0].id)
          }
        } else {
          setCourses([])
        }
      } catch (error) {
        console.error('Error loading teacher courses:', error)
        setCourses([])
      }
    }
    
    loadTeacherCourses()
  }, [user?.id, selectedCourse])

  const getStudentGrades = (studentId: string, courseId: string) => {
    return grades.filter(g => g.studentId === studentId && g.courseId === courseId)
  }

  const getAvailableGradeTypes = (studentId: string, courseId: string) => {
    const existingTypes = getStudentGrades(studentId, courseId).map(g => g.type)
    const allTypes = ["Test 1", "Test 2", "Test 3", "Midterm", "Final", "Assignment 1", "Assignment 2", "Assignment 3", "Project 1", "Project 2", "Quiz 1", "Quiz 2", "Participation"]
    return allTypes.filter(type => !existingTypes.includes(type))
  }

  const handleAddGrade = (studentId: string, courseId: string) => {
    const newGrade: Grade = {
      id: `temp_${Date.now()}`,
      studentId,
      courseId,
      type: "",
      score: 0,
      maxScore: 100,
      status: "draft"
    }
    setNewGrades(prev => ({ ...prev, [studentId]: newGrade }))
  }

  const handleSaveNewGrade = async (studentId: string) => {
    const newGrade = newGrades[studentId]
    if (!newGrade || !newGrade.type || newGrade.score === 0) {
      alert("Please fill in all grade details")
      return
    }

    try {
      const response = await fetch('/api/grades', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          studentId: newGrade.studentId,
          courseId: newGrade.courseId,
          type: newGrade.type,
          score: newGrade.score,
          maxScore: newGrade.maxScore,
          status: newGrade.status
        })
      })

      if (response.ok) {
        // Remove from new grades and refresh
        const { [studentId]: removed, ...rest } = newGrades
        setNewGrades(rest)
        // Refresh grades
        loadGrades()
      } else {
        alert("Failed to save grade")
      }
    } catch (error) {
      console.error('Error saving grade:', error)
      alert("Error saving grade")
    }
  }

  const handleEditGrade = (grade: Grade) => {
    setEditingGrades(prev => ({ ...prev, [grade.id]: { ...grade } }))
  }

  const handleSaveEditedGrade = async (gradeId: string) => {
    const editedGrade = editingGrades[gradeId]
    if (!editedGrade) return

    try {
      const response = await fetch(`/api/grades/${gradeId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(editedGrade)
      })

      if (response.ok) {
        // Remove from editing and refresh
        const { [gradeId]: removed, ...rest } = editingGrades
        setEditingGrades(rest)
        // Refresh grades
        loadGrades()
      } else {
        alert("Failed to update grade")
      }
    } catch (error) {
      console.error('Error updating grade:', error)
      alert("Error updating grade")
    }
  }

  const handleDeleteGrade = async (gradeId: string) => {
    if (!confirm("Are you sure you want to delete this grade?")) return

    try {
      const response = await fetch(`/api/grades/${gradeId}`, {
        method: 'DELETE'
      })

      if (response.ok) {
        // Refresh grades
        loadGrades()
      } else {
        alert("Failed to delete grade")
      }
    } catch (error) {
      console.error('Error deleting grade:', error)
      alert("Error deleting grade")
    }
  }

  const loadGrades = async () => {
    if (!selectedCourse) return
    
    try {
      const response = await fetch(`/api/courses/${selectedCourse}/grades`)
      if (response.ok) {
        const result = await response.json()
        setGrades(result.data || [])
      }
    } catch (error) {
      console.error('Error loading grades:', error)
    }
  }

  useEffect(() => {
    loadGrades()
  }, [selectedCourse])

  const selectedCourseData = courses.find(c => c.id === selectedCourse)

  const calculateAverage = (studentId: string, courseId: string) => {
    const studentGrades = getStudentGrades(studentId, courseId)
    if (studentGrades.length === 0) return 0
    
    const totalScore = studentGrades.reduce((sum, grade) => sum + grade.score, 0)
    const totalMax = studentGrades.reduce((sum, grade) => sum + grade.maxScore, 0)
    
    return totalMax > 0 ? Math.round((totalScore / totalMax) * 100) : 0
  }

  const stats = [
    {
      title: "My Courses",
      value: courses.length,
      icon: BookOpen,
      color: "text-blue-600",
    },
    {
      title: "Total Students",
      value: courses.reduce((total, course) => total + course.students.length, 0),
      icon: Users,
      color: "text-green-600",
    },
    {
      title: "Pending Grades",
      value: grades.filter((g) => g.status === "draft").length,
      icon: FileText,
      color: "text-orange-600",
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
              <div className="text-sm font-semibold gradient-text">Teacher</div>
              <div className="text-xs text-muted-foreground">Dashboard</div>
            </div>
          </div>
        </SidebarHeader>
        <SidebarContent>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton isActive={activeTab === "courses"} onClick={() => setActiveTab("courses")}>
                <BookOpen />
                <span>My Courses</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton isActive={activeTab === "grades"} onClick={() => setActiveTab("grades")}>
                <FileText />
                <span>Grade Management</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton isActive={activeTab === "students"} onClick={() => setActiveTab("students")}>
                <Users />
                <span>Student Lists</span>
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
                  <h1 className="text-2xl font-bold gradient-text">Teacher Dashboard</h1>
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
              <TabsList className="grid w-full grid-cols-5">
                <TabsTrigger value="courses">My Courses</TabsTrigger>
                <TabsTrigger value="grades">Grade Management</TabsTrigger>
                <TabsTrigger value="students">Student Lists</TabsTrigger>
                <TabsTrigger value="notifications">Notifications</TabsTrigger>
                <TabsTrigger value="calendar">Calendar</TabsTrigger>
              </TabsList>

              <TabsContent value="courses" className="space-y-6">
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

                {/* Course Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {courses.map((course) => (
                    <Card key={course.id}>
                      <CardHeader>
                        <CardTitle>{course.courseName}</CardTitle>
                        <CardDescription>{course.courseCode}</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-4">
                          <div className="flex items-center justify-between">
                            <span className="text-sm text-gray-600">Enrolled Students</span>
                            <Badge variant="secondary">{course.students.length}</Badge>
                          </div>
                          <div className="space-y-2">
                            <p className="text-sm font-medium">Recent Students:</p>
                            {course.students.slice(0, 3).map((student) => (
                              <div key={student.id} className="flex items-center justify-between text-sm">
                                <span>{student.name}</span>
                                <span className="text-gray-500">{student.studentId}</span>
                              </div>
                            ))}
                          </div>
                          <div className="grid grid-cols-2 gap-2">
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
                        {courses.map((course) => (
                          <SelectItem key={course.id} value={course.id}>
                            {course.courseName} ({course.courseCode})
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                {selectedCourse && selectedCourseData && (
                  <Card>
                    <CardHeader>
                      <CardTitle>{selectedCourseData.courseName} - Grade Management</CardTitle>
                      <CardDescription>
                        Manage grades for all enrolled students. Add new grades or edit existing ones.
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="p-0">
                      <div className="overflow-x-auto">
                        <Table>
                          <TableHeader>
                            <TableRow>
                              <TableHead>Student</TableHead>
                              <TableHead>Student ID</TableHead>
                              <TableHead>Grade Type</TableHead>
                              <TableHead>Score</TableHead>
                              <TableHead>Max Score</TableHead>
                              <TableHead>Status</TableHead>
                              <TableHead>Actions</TableHead>
                            </TableRow>
                          </TableHeader>
                          <TableBody>
                            {selectedCourseData.students.map((student) => {
                              const studentGrades = getStudentGrades(student.id, selectedCourse)
                              const availableTypes = getAvailableGradeTypes(student.id, selectedCourse)
                              const isAddingGrade = newGrades[student.id]
                              const hasGrades = studentGrades.length > 0

                              return (
                                <TableRow key={student.id}>
                                  <TableCell className="font-medium">{student.name}</TableCell>
                                  <TableCell>{student.studentId}</TableCell>
                                  <TableCell>
                                    {isAddingGrade ? (
                                      <Select 
                                        value={newGrades[student.id]?.type || ""} 
                                        onValueChange={(value) => setNewGrades(prev => ({
                                          ...prev,
                                          [student.id]: { ...prev[student.id], type: value }
                                        }))}
                                      >
                                        <SelectTrigger className="w-32">
                                          <SelectValue placeholder="Type" />
                                        </SelectTrigger>
                                        <SelectContent>
                                          {availableTypes.map((type) => (
                                            <SelectItem key={type} value={type}>
                                              {type}
                                            </SelectItem>
                                          ))}
                                        </SelectContent>
                                      </Select>
                                    ) : (
                                      <span className="text-slate-500">
                                        {hasGrades ? `${studentGrades.length} grades` : 'No grades'}
                                      </span>
                                    )}
                                  </TableCell>
                                  <TableCell>
                                    {isAddingGrade ? (
                                      <Input
                                        type="number"
                                        placeholder="Score"
                                        value={newGrades[student.id]?.score || ""}
                                        onChange={(e) => setNewGrades(prev => ({
                                          ...prev,
                                          [student.id]: { ...prev[student.id], score: parseFloat(e.target.value) || 0 }
                                        }))}
                                        className="w-20"
                                      />
                                    ) : (
                                      <span className="text-slate-500">-</span>
                                    )}
                                  </TableCell>
                                  <TableCell>
                                    {isAddingGrade ? (
                                      <Input
                                        type="number"
                                        placeholder="Max"
                                        value={newGrades[student.id]?.maxScore || ""}
                                        onChange={(e) => setNewGrades(prev => ({
                                          ...prev,
                                          [student.id]: { ...prev[student.id], maxScore: parseFloat(e.target.value) || 100 }
                                        }))}
                                        className="w-20"
                                      />
                                    ) : (
                                      <span className="text-slate-500">-</span>
                                    )}
                                  </TableCell>
                                  <TableCell>
                                    {isAddingGrade ? (
                                      <Select 
                                        value={newGrades[student.id]?.status || "draft"} 
                                        onValueChange={(value: "draft" | "final") => setNewGrades(prev => ({
                                          ...prev,
                                          [student.id]: { ...prev[student.id], status: value }
                                        }))}
                                      >
                                        <SelectTrigger className="w-24">
                                          <SelectValue />
                                        </SelectTrigger>
                                        <SelectContent>
                                          <SelectItem value="draft">Draft</SelectItem>
                                          <SelectItem value="final">Final</SelectItem>
                                        </SelectContent>
                                      </Select>
                                    ) : (
                                      <span className="text-slate-500">-</span>
                                    )}
                                  </TableCell>
                                  <TableCell>
                                    {isAddingGrade ? (
                                      <div className="flex gap-1">
                                        <Button 
                                          size="sm" 
                                          onClick={() => handleSaveNewGrade(student.id)}
                                          className="h-7 px-2"
                                        >
                                          <Check className="h-3 w-3" />
                                        </Button>
                                        <Button 
                                          size="sm" 
                                          variant="outline"
                                          onClick={() => {
                                            const { [student.id]: removed, ...rest } = newGrades
                                            setNewGrades(rest)
                                          }}
                                          className="h-7 px-2"
                                        >
                                          <X className="h-3 w-3" />
                                        </Button>
                                      </div>
                                    ) : (
                                      <Button 
                                        size="sm" 
                                        onClick={() => handleAddGrade(student.id, selectedCourse)}
                                        disabled={availableTypes.length === 0}
                                        className="h-7 px-2"
                                      >
                                        <Plus className="h-3 w-3" />
                                      </Button>
                                    )}
                                  </TableCell>
                                </TableRow>
                              )
                            })}
                          </TableBody>
                        </Table>
                      </div>

                      {/* Existing Grades Display */}
                      {grades.length > 0 && (
                        <div className="p-6 border-t">
                          <h3 className="text-lg font-semibold mb-4">Existing Grades</h3>
                          <div className="overflow-x-auto">
                            <Table>
                              <TableHeader>
                                <TableRow>
                                  <TableHead>Student</TableHead>
                                  <TableHead>Grade Type</TableHead>
                                  <TableHead>Score</TableHead>
                                  <TableHead>Max Score</TableHead>
                                  <TableHead>Percentage</TableHead>
                                  <TableHead>Status</TableHead>
                                  <TableHead>Actions</TableHead>
                                </TableRow>
                              </TableHeader>
                              <TableBody>
                                {grades.map((grade) => {
                                  const student = selectedCourseData.students.find(s => s.id === grade.studentId)
                                  const isEditing = editingGrades[grade.id]
                                  const editedGrade = isEditing || grade
                                  
                                  return (
                                    <TableRow key={grade.id}>
                                      <TableCell className="font-medium">
                                        {student?.name || 'Unknown Student'}
                                      </TableCell>
                                      <TableCell>
                                        {isEditing ? (
                                          <Input
                                            value={editedGrade.type}
                                            onChange={(e) => setEditingGrades(prev => ({
                                              ...prev,
                                              [grade.id]: { ...prev[grade.id], type: e.target.value }
                                            }))}
                                            className="w-32"
                                          />
                                        ) : (
                                          grade.type
                                        )}
                                      </TableCell>
                                      <TableCell>
                                        {isEditing ? (
                                          <Input
                                            type="number"
                                            value={editedGrade.score}
                                            onChange={(e) => setEditingGrades(prev => ({
                                              ...prev,
                                              [grade.id]: { ...prev[grade.id], score: parseFloat(e.target.value) || 0 }
                                            }))}
                                            className="w-20"
                                          />
                                        ) : (
                                          grade.score
                                        )}
                                      </TableCell>
                                      <TableCell>
                                        {isEditing ? (
                                          <Input
                                            type="number"
                                            value={editedGrade.maxScore}
                                            onChange={(e) => setEditingGrades(prev => ({
                                              ...prev,
                                              [grade.id]: { ...prev[grade.id], maxScore: parseFloat(e.target.value) || 100 }
                                            }))}
                                            className="w-20"
                                          />
                                        ) : (
                                          grade.maxScore
                                        )}
                                      </TableCell>
                                      <TableCell>
                                        {Math.round((grade.score / grade.maxScore) * 100)}%
                                      </TableCell>
                                      <TableCell>
                                        {isEditing ? (
                                          <Select 
                                            value={editedGrade.status} 
                                            onValueChange={(value: "draft" | "final") => setEditingGrades(prev => ({
                                              ...prev,
                                              [grade.id]: { ...prev[grade.id], status: value }
                                            }))}
                                          >
                                            <SelectTrigger className="w-24">
                                              <SelectValue />
                                            </SelectTrigger>
                                            <SelectContent>
                                              <SelectItem value="draft">Draft</SelectItem>
                                              <SelectItem value="final">Final</SelectItem>
                                            </SelectContent>
                                          </Select>
                                        ) : (
                                          <Badge variant={grade.status === 'final' ? 'default' : 'secondary'}>
                                            {grade.status}
                                          </Badge>
                                        )}
                                      </TableCell>
                                      <TableCell>
                                        {isEditing ? (
                                          <div className="flex gap-1">
                                            <Button 
                                              size="sm" 
                                              onClick={() => handleSaveEditedGrade(grade.id)}
                                              className="h-7 px-2"
                                            >
                                              <Check className="h-3 w-3" />
                                            </Button>
                                            <Button 
                                              size="sm" 
                                              variant="outline"
                                              onClick={() => {
                                                const { [grade.id]: removed, ...rest } = editingGrades
                                                setEditingGrades(rest)
                                              }}
                                              className="h-7 px-2"
                                            >
                                              <X className="h-3 w-3" />
                                            </Button>
                                          </div>
                                        ) : (
                                          <div className="flex gap-1">
                                            <Button 
                                              size="sm" 
                                              variant="outline"
                                              onClick={() => handleEditGrade(grade)}
                                              className="h-7 px-2"
                                            >
                                              <Edit className="h-3 w-3" />
                                            </Button>
                                            <Button 
                                              size="sm" 
                                              variant="outline"
                                              onClick={() => handleDeleteGrade(grade.id)}
                                              className="h-7 px-2 text-red-600 hover:text-red-700"
                                            >
                                              <X className="h-3 w-3" />
                                            </Button>
                                          </div>
                                        )}
                                      </TableCell>
                                    </TableRow>
                                  )
                                })}
                              </TableBody>
                            </Table>
                          </div>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                )}
              </TabsContent>

              <TabsContent value="students" className="space-y-6">
                <h2 className="text-2xl font-bold">Student Lists</h2>

                <div className="space-y-6">
                  {courses.map((course) => (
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
                              <TableHead>Current Average</TableHead>
                              <TableHead>Status</TableHead>
                            </TableRow>
                          </TableHeader>
                          <TableBody>
                            {course.students.map((student) => {
                              const average = calculateAverage(student.id, course.id)
                              return (
                                <TableRow key={student.id}>
                                  <TableCell className="font-medium">{student.studentId}</TableCell>
                                  <TableCell>{student.name}</TableCell>
                                  <TableCell>{average > 0 ? `${average}%` : "No grades yet"}</TableCell>
                                  <TableCell>
                                    <Badge variant={average >= 70 ? "default" : average > 0 ? "destructive" : "secondary"}>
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

              <TabsContent value="notifications" className="space-y-6">
                <NotificationCenter userId={user?.id || "teacher"} userRole="teacher" />
              </TabsContent>

              <TabsContent value="calendar" className="space-y-6">
                <CalendarWidget userId={user?.id || "teacher"} userRole="teacher" />
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </SidebarInset>
    </SidebarProvider>
  )
}
