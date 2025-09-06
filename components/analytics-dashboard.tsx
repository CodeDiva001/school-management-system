"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Progress } from "@/components/ui/progress"
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  AreaChart,
  Area
} from "recharts"
import { 
  TrendingUp, 
  TrendingDown, 
  Users, 
  BookOpen, 
  GraduationCap, 
  Target,
  Award,
  Clock,
  Calendar,
  BarChart3,
  PieChart as PieChartIcon,
  Activity
} from "lucide-react"

interface AnalyticsData {
  studentCount: number
  teacherCount: number
  courseCount: number
  averageGPA: number
  passingRate: number
  attendanceRate: number
  gradeDistribution: Record<string, number>
  departmentStats: Record<string, any>
  monthlyEnrollment: Array<{ month: string; students: number }>
  coursePerformance: Array<{ course: string; average: number; students: number }>
}

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8']

export function AnalyticsDashboard() {
  const [analyticsData, setAnalyticsData] = useState<AnalyticsData | null>(null)
  const [selectedPeriod, setSelectedPeriod] = useState("current")
  const [selectedDepartment, setSelectedDepartment] = useState("all")
  const [activeTab, setActiveTab] = useState("overview")

  // Mock data - in real app this would come from the data manager
  useEffect(() => {
    const mockData: AnalyticsData = {
      studentCount: 150,
      teacherCount: 25,
      courseCount: 45,
      averageGPA: 3.4,
      passingRate: 87,
      attendanceRate: 92,
      gradeDistribution: {
        "A (90-100%)": 25,
        "B (80-89%)": 35,
        "C (70-79%)": 20,
        "D (60-69%)": 15,
        "F (Below 60%)": 5
      },
      departmentStats: {
        "Computer Science": {
          studentCount: 45,
          teacherCount: 8,
          courseCount: 12,
          averageGPA: 3.6
        },
        "Mathematics": {
          studentCount: 35,
          teacherCount: 6,
          courseCount: 10,
          averageGPA: 3.2
        },
        "Physics": {
          studentCount: 25,
          teacherCount: 4,
          courseCount: 8,
          averageGPA: 3.4
        },
        "Chemistry": {
          studentCount: 20,
          teacherCount: 3,
          courseCount: 6,
          averageGPA: 3.1
        },
        "Biology": {
          studentCount: 25,
          teacherCount: 4,
          courseCount: 9,
          averageGPA: 3.3
        }
      },
      monthlyEnrollment: [
        { month: "Jan", students: 120 },
        { month: "Feb", students: 125 },
        { month: "Mar", students: 130 },
        { month: "Apr", students: 135 },
        { month: "May", students: 140 },
        { month: "Jun", students: 145 },
        { month: "Jul", students: 150 }
      ],
      coursePerformance: [
        { course: "CS101", average: 85, students: 30 },
        { course: "CS201", average: 78, students: 25 },
        { course: "MATH101", average: 82, students: 35 },
        { course: "MATH201", average: 75, students: 28 },
        { course: "PHYS101", average: 80, students: 22 },
        { course: "CHEM101", average: 77, students: 20 }
      ]
    }
    
    setAnalyticsData(mockData)
  }, [])

  if (!analyticsData) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading analytics...</p>
        </div>
      </div>
    )
  }

  const gradeDistributionData = Object.entries(analyticsData.gradeDistribution).map(([grade, count]) => ({
    grade,
    count,
    percentage: Math.round((count / Object.values(analyticsData.gradeDistribution).reduce((a, b) => a + b, 0)) * 100)
  }))

  const departmentData = Object.entries(analyticsData.departmentStats).map(([dept, stats]) => ({
    department: dept,
    ...stats
  }))

  const getPerformanceColor = (value: number, threshold: number) => {
    return value >= threshold ? "text-green-600" : "text-red-600"
  }

  const getPerformanceIcon = (value: number, threshold: number) => {
    return value >= threshold ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold gradient-text">Analytics Dashboard</h1>
          <p className="text-muted-foreground">Comprehensive insights into school performance</p>
        </div>
        <div className="flex gap-2">
          <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
            <SelectTrigger className="w-40">
              <SelectValue placeholder="Select period" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="current">Current Semester</SelectItem>
              <SelectItem value="previous">Previous Semester</SelectItem>
              <SelectItem value="year">Academic Year</SelectItem>
            </SelectContent>
          </Select>
          <Select value={selectedDepartment} onValueChange={setSelectedDepartment}>
            <SelectTrigger className="w-40">
              <SelectValue placeholder="All Departments" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Departments</SelectItem>
              {Object.keys(analyticsData.departmentStats).map(dept => (
                <SelectItem key={dept} value={dept}>{dept}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="academics">Academics</TabsTrigger>
          <TabsTrigger value="departments">Departments</TabsTrigger>
          <TabsTrigger value="trends">Trends</TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview" className="space-y-6">
          {/* Key Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="gradient-card soft-shadow">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Total Students</p>
                    <p className="text-3xl font-bold">{analyticsData.studentCount}</p>
                    <p className="text-sm text-green-600 flex items-center gap-1 mt-1">
                      <TrendingUp className="w-3 h-3" />
                      +5% from last month
                    </p>
                  </div>
                  <div className="icon-pill size-12 rounded-xl text-white grid place-items-center">
                    <Users className="size-6" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="gradient-card soft-shadow">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Average GPA</p>
                    <p className="text-3xl font-bold">{analyticsData.averageGPA}</p>
                    <p className="text-sm text-green-600 flex items-center gap-1 mt-1">
                      <TrendingUp className="w-3 h-3" />
                      +0.1 from last semester
                    </p>
                  </div>
                  <div className="icon-pill size-12 rounded-xl text-white grid place-items-center">
                    <Award className="size-6" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="gradient-card soft-shadow">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Passing Rate</p>
                    <p className="text-3xl font-bold">{analyticsData.passingRate}%</p>
                    <p className="text-sm text-green-600 flex items-center gap-1 mt-1">
                      <TrendingUp className="w-3 h-3" />
                      +2% from last semester
                    </p>
                  </div>
                  <div className="icon-pill size-12 rounded-xl text-white grid place-items-center">
                    <Target className="size-6" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="gradient-card soft-shadow">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Attendance Rate</p>
                    <p className="text-3xl font-bold">{analyticsData.attendanceRate}%</p>
                    <p className="text-sm text-green-600 flex items-center gap-1 mt-1">
                      <TrendingUp className="w-3 h-3" />
                      +1% from last month
                    </p>
                  </div>
                  <div className="icon-pill size-12 rounded-xl text-white grid place-items-center">
                    <Clock className="size-6" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Charts Row */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Grade Distribution */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <PieChartIcon className="w-5 h-5" />
                  Grade Distribution
                </CardTitle>
                <CardDescription>Current semester grade breakdown</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={gradeDistributionData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ grade, percentage }) => `${grade}: ${percentage}%`}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="count"
                    >
                      {gradeDistributionData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Monthly Enrollment */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Activity className="w-5 h-5" />
                  Monthly Enrollment
                </CardTitle>
                <CardDescription>Student enrollment trends</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <AreaChart data={analyticsData.monthlyEnrollment}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Area 
                      type="monotone" 
                      dataKey="students" 
                      stroke="#8884d8" 
                      fill="#8884d8" 
                      fillOpacity={0.3} 
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Academics Tab */}
        <TabsContent value="academics" className="space-y-6">
          {/* Course Performance */}
          <Card>
            <CardHeader>
              <CardTitle>Course Performance Overview</CardTitle>
              <CardDescription>Average grades and student counts by course</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <BarChart data={analyticsData.coursePerformance}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="course" />
                  <YAxis yAxisId="left" />
                  <YAxis yAxisId="right" orientation="right" />
                  <Tooltip />
                  <Bar yAxisId="left" dataKey="average" fill="#8884d8" name="Average Grade" />
                  <Bar yAxisId="right" dataKey="students" fill="#82ca9d" name="Student Count" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Performance Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Top Performing Courses</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {analyticsData.coursePerformance
                    .sort((a, b) => b.average - a.average)
                    .slice(0, 3)
                    .map((course, index) => (
                      <div key={course.course} className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Badge variant="secondary">{index + 1}</Badge>
                          <span className="font-medium">{course.course}</span>
                        </div>
                        <span className="text-lg font-bold text-green-600">
                          {course.average}%
                        </span>
                      </div>
                    ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Grade Improvement</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="text-center">
                    <p className="text-2xl font-bold text-green-600">+0.3</p>
                    <p className="text-sm text-muted-foreground">GPA Improvement</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold text-green-600">+5%</p>
                    <p className="text-sm text-muted-foreground">Passing Rate</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold text-green-600">+3%</p>
                    <p className="text-sm text-muted-foreground">A Grades</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Academic Goals</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span>Target GPA: 3.5</span>
                      <span>{analyticsData.averageGPA}/3.5</span>
                    </div>
                    <Progress value={(analyticsData.averageGPA / 3.5) * 100} className="h-2" />
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span>Target Passing: 90%</span>
                      <span>{analyticsData.passingRate}%</span>
                    </div>
                    <Progress value={analyticsData.passingRate} className="h-2" />
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span>Target Attendance: 95%</span>
                      <span>{analyticsData.attendanceRate}%</span>
                    </div>
                    <Progress value={analyticsData.attendanceRate} className="h-2" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Departments Tab */}
        <TabsContent value="departments" className="space-y-6">
          {/* Department Performance Chart */}
          <Card>
            <CardHeader>
              <CardTitle>Department Performance Comparison</CardTitle>
              <CardDescription>Student count, teacher count, and average GPA by department</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <BarChart data={departmentData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="department" />
                  <YAxis yAxisId="left" />
                  <YAxis yAxisId="right" orientation="right" />
                  <Tooltip />
                  <Bar yAxisId="left" dataKey="studentCount" fill="#8884d8" name="Students" />
                  <Bar yAxisId="right" dataKey="averageGPA" fill="#82ca9d" name="Avg GPA" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Department Details */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {departmentData.map((dept) => (
              <Card key={dept.department} className="gradient-card">
                <CardHeader>
                  <CardTitle className="text-lg">{dept.department}</CardTitle>
                  <CardDescription>Department Statistics</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-muted-foreground">Students</span>
                      <Badge variant="secondary">{dept.studentCount}</Badge>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-muted-foreground">Teachers</span>
                      <Badge variant="secondary">{dept.teacherCount}</Badge>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-muted-foreground">Courses</span>
                      <Badge variant="secondary">{dept.courseCount}</Badge>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-muted-foreground">Avg GPA</span>
                      <Badge 
                        variant={dept.averageGPA >= 3.5 ? "default" : "secondary"}
                        className={dept.averageGPA >= 3.5 ? "text-green-600" : ""}
                      >
                        {dept.averageGPA}
                      </Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Trends Tab */}
        <TabsContent value="trends" className="space-y-6">
          {/* Enrollment Trends */}
          <Card>
            <CardHeader>
              <CardTitle>Enrollment Trends</CardTitle>
              <CardDescription>Student enrollment over the academic year</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <LineChart data={analyticsData.monthlyEnrollment}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Line 
                    type="monotone" 
                    dataKey="students" 
                    stroke="#8884d8" 
                    strokeWidth={3}
                    dot={{ fill: "#8884d8", strokeWidth: 2, r: 4 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Performance Trends */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>GPA Trends</CardTitle>
                <CardDescription>Average GPA progression</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Semester 1</span>
                    <span className="font-medium">3.2</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Semester 2</span>
                    <span className="font-medium">3.3</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Semester 3</span>
                    <span className="font-medium">3.4</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Current</span>
                    <span className="font-bold text-green-600">3.4</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Passing Rate Trends</CardTitle>
                <CardDescription>Passing rate progression</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Semester 1</span>
                    <span className="font-medium">82%</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Semester 2</span>
                    <span className="font-medium">85%</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Semester 3</span>
                    <span className="font-medium">87%</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Current</span>
                    <span className="font-bold text-green-600">87%</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
