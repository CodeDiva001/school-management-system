"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Calendar as CalendarIcon, Plus, Clock, MapPin, Users, ChevronLeft, ChevronRight, Calendar } from "lucide-react"
import { format, startOfMonth, endOfMonth, eachDayOfInterval, isSameMonth, isSameDay, addMonths, subMonths, startOfWeek, endOfWeek, isToday } from "date-fns"

interface CalendarEvent {
  id: string
  title: string
  description?: string
  date: Date
  startTime: string
  endTime: string
  location?: string
  type: "class" | "exam" | "assignment" | "meeting" | "personal"
  priority: "low" | "medium" | "high" | "urgent"
  attendees?: string[]
  color: string
  target: "all" | "students" | "teachers"
  createdByRole: "admin" | "teacher" | "student"
}

interface CalendarWidgetProps {
  userId: string
  userRole: "admin" | "teacher" | "student"
}

const EVENT_COLORS = {
  class: "bg-blue-500",
  exam: "bg-red-500",
  assignment: "bg-yellow-500",
  meeting: "bg-green-500",
  personal: "bg-purple-500"
}

const EVENT_COLORS_LIGHT = {
  class: "bg-blue-100 text-blue-800 border-blue-200",
  exam: "bg-red-100 text-red-800 border-red-200",
  assignment: "bg-yellow-100 text-yellow-800 border-yellow-200",
  meeting: "bg-green-100 text-green-800 border-green-200",
  personal: "bg-purple-100 text-purple-800 border-purple-200"
}

export function CalendarWidget({ userId, userRole }: CalendarWidgetProps) {
  const [currentDate, setCurrentDate] = useState(new Date())
  const [events, setEvents] = useState<CalendarEvent[]>([])
  const [selectedDate, setSelectedDate] = useState<Date | null>(null)
  const [showAddEvent, setShowAddEvent] = useState(false)
  const [newEvent, setNewEvent] = useState<Partial<CalendarEvent>>({
    title: "",
    description: "",
    startTime: "09:00",
    endTime: "10:00",
    location: "",
    type: "class",
    priority: "medium",
    color: "bg-blue-500",
    target: "all"
  })

  // Load events from localStorage; seed mock on first run
  useEffect(() => {
    try {
      const raw = localStorage.getItem("calendar_events")
      if (raw) {
        const parsed: CalendarEvent[] = JSON.parse(raw).map((e: any) => ({ ...e, date: new Date(e.date) }))
        setEvents(parsed)
      } else {
        const seed: CalendarEvent[] = [
          {
            id: "1",
            title: "CS101 Lecture",
            description: "Introduction to Programming",
            date: new Date(),
            startTime: "09:00",
            endTime: "10:30",
            location: "Room 101",
            type: "class",
            priority: "high",
            attendees: ["Teachers", "Students"],
            color: "bg-blue-500",
            target: "all",
            createdByRole: "teacher"
          },
          {
            id: "2",
            title: "Faculty Meeting",
            description: "Weekly department meeting",
            date: new Date(),
            startTime: "16:00",
            endTime: "17:00",
            location: "Conference Room A",
            type: "meeting",
            priority: "medium",
            attendees: ["Faculty"],
            color: "bg-green-500",
            target: "teachers",
            createdByRole: "admin"
          }
        ]
        setEvents(seed)
        localStorage.setItem("calendar_events", JSON.stringify(seed))
      }
    } catch {}
  }, [])

  const monthStart = startOfMonth(currentDate)
  const monthEnd = endOfMonth(currentDate)
  const calendarStart = startOfWeek(monthStart)
  const calendarEnd = endOfWeek(monthEnd)

  const calendarDays = eachDayOfInterval({ start: calendarStart, end: calendarEnd })

  const roleCanCreate = userRole === "admin" || userRole === "teacher"

  const getEventsForDate = (date: Date) => {
    const visibleTargets = userRole === "admin" ? ["all", "students", "teachers"]
      : userRole === "teacher" ? ["all", "teachers"]
      : ["all", "students"]
    return events.filter(event => isSameDay(new Date(event.date), date) && visibleTargets.includes(event.target))
  }

  const handleDateClick = (date: Date) => {
    setSelectedDate(date)
  }

  const persistEvents = (next: CalendarEvent[]) => {
    setEvents(next)
    try { localStorage.setItem("calendar_events", JSON.stringify(next)) } catch {}
  }

  const handleAddEvent = () => {
    if (!roleCanCreate) return
    if (selectedDate && newEvent.title && newEvent.startTime && newEvent.endTime) {
      const event: CalendarEvent = {
        id: Date.now().toString(),
        title: newEvent.title!,
        description: newEvent.description || "",
        date: selectedDate,
        startTime: newEvent.startTime!,
        endTime: newEvent.endTime!,
        location: newEvent.location || "",
        type: newEvent.type as CalendarEvent["type"],
        priority: newEvent.priority as CalendarEvent["priority"],
        attendees: newEvent.attendees || [],
        color: EVENT_COLORS[newEvent.type as keyof typeof EVENT_COLORS] || "bg-blue-500",
        target: (newEvent.target as CalendarEvent["target"]) || "all",
        createdByRole: userRole
      }

      const next = [...events, event]
      persistEvents(next)
      setNewEvent({
        title: "",
        description: "",
        startTime: "09:00",
        endTime: "10:00",
        location: "",
        type: "class",
        priority: "medium",
        color: "bg-blue-500",
        target: "all"
      })
      setShowAddEvent(false)
    }
  }

  const deleteEvent = (eventId: string) => {
    const next = events.filter(event => event.id !== eventId)
    persistEvents(next)
  }

  const navigateMonth = (direction: "prev" | "next") => {
    setCurrentDate(prev => direction === "next" ? addMonths(prev, 1) : subMonths(prev, 1))
  }

  const goToToday = () => {
    setCurrentDate(new Date())
  }

  const getEventPriorityColor = (priority: string) => {
    switch (priority) {
      case "urgent":
        return "bg-red-100 text-red-800 border-red-200"
      case "high":
        return "bg-orange-100 text-orange-800 border-orange-200"
      case "medium":
        return "bg-yellow-100 text-yellow-800 border-yellow-200"
      default:
        return "bg-gray-100 text-gray-800 border-gray-200"
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold gradient-text">Calendar</h1>
          <p className="text-muted-foreground">Manage your schedule and events</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={goToToday}>
            <Calendar className="w-4 h-4 mr-2" />
            Today
          </Button>
          {roleCanCreate && (
            <Dialog open={showAddEvent} onOpenChange={setShowAddEvent}>
              <DialogTrigger asChild>
                <Button>
                  <Plus className="w-4 h-4 mr-2" />
                  Add Event
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-md">
                <DialogHeader>
                  <DialogTitle>Add New Event</DialogTitle>
                  <DialogDescription>Create a new calendar event</DialogDescription>
                </DialogHeader>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="eventTitle">Event Title</Label>
                    <Input
                      id="eventTitle"
                      placeholder="Enter event title"
                      value={newEvent.title}
                      onChange={(e) => setNewEvent({ ...newEvent, title: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="eventDescription">Description</Label>
                    <Textarea
                      id="eventDescription"
                      placeholder="Enter event description"
                      value={newEvent.description}
                      onChange={(e) => setNewEvent({ ...newEvent, description: e.target.value })}
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="startTime">Start Time</Label>
                      <Input
                        id="startTime"
                        type="time"
                        value={newEvent.startTime}
                        onChange={(e) => setNewEvent({ ...newEvent, startTime: e.target.value })}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="endTime">End Time</Label>
                      <Input
                        id="endTime"
                        type="time"
                        value={newEvent.endTime}
                        onChange={(e) => setNewEvent({ ...newEvent, endTime: e.target.value })}
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="eventLocation">Location</Label>
                    <Input
                      id="eventLocation"
                      placeholder="Enter location"
                      value={newEvent.location}
                      onChange={(e) => setNewEvent({ ...newEvent, location: e.target.value })}
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="eventType">Event Type</Label>
                      <Select
                        value={newEvent.type}
                        onValueChange={(value) => setNewEvent({ ...newEvent, type: value as CalendarEvent["type"] })}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="class">Class</SelectItem>
                          <SelectItem value="exam">Exam</SelectItem>
                          <SelectItem value="assignment">Assignment</SelectItem>
                          <SelectItem value="meeting">Meeting</SelectItem>
                          <SelectItem value="personal">Personal</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="eventPriority">Priority</Label>
                      <Select
                        value={newEvent.priority}
                        onValueChange={(value) => setNewEvent({ ...newEvent, priority: value as CalendarEvent["priority"] })}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select priority" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="low">Low</SelectItem>
                          <SelectItem value="medium">Medium</SelectItem>
                          <SelectItem value="high">High</SelectItem>
                          <SelectItem value="urgent">Urgent</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="eventTarget">Target Audience</Label>
                    <Select
                      value={newEvent.target}
                      onValueChange={(value) => setNewEvent({ ...newEvent, target: value as CalendarEvent["target"] })}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select audience" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Members</SelectItem>
                        <SelectItem value="students">Students Only</SelectItem>
                        <SelectItem value="teachers">Teachers Only</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="flex gap-2">
                    <Button className="flex-1" onClick={handleAddEvent}>
                      Add Event
                    </Button>
                    <Button variant="outline" className="flex-1" onClick={() => setShowAddEvent(false)}>
                      Cancel
                    </Button>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          )}
        </div>
      </div>

      {/* Calendar Navigation */}
      <Card>
        <CardContent className="p-4">
          <div className="flex items-center justify-between mb-4">
            <Button variant="outline" size="sm" onClick={() => navigateMonth("prev")}>
              <ChevronLeft className="w-4 h-4" />
            </Button>
            <h2 className="text-lg font-semibold">
              {format(currentDate, "MMMM yyyy")}
            </h2>
            <Button variant="outline" size="sm" onClick={() => navigateMonth("next")}>
              <ChevronRight className="w-4 h-4" />
            </Button>
          </div>

          {/* Calendar Grid */}
          <div className="grid grid-cols-7 gap-1">
            {/* Day Headers */}
            {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map(day => (
              <div key={day} className="p-2 text-center text-sm font-medium text-muted-foreground">
                {day}
              </div>
            ))}

            {/* Calendar Days */}
            {calendarDays.map((day, index) => {
              const dayEvents = getEventsForDate(day)
              const isCurrentMonth = isSameMonth(day, currentDate)
              const isCurrentDay = isToday(day)

              return (
                <div
                  key={index}
                  className={`min-h-[100px] p-2 border border-border cursor-pointer transition-colors hover:bg-muted/50 ${
                    !isCurrentMonth ? "text-muted-foreground bg-muted/20" : ""
                  } ${isCurrentDay ? "ring-2 ring-primary" : ""}`}
                  onClick={() => handleDateClick(day)}
                >
                  <div className="text-sm font-medium mb-1">
                    {format(day, "d")}
                  </div>
                  <div className="space-y-1">
                    {dayEvents.slice(0, 3).map(event => (
                      <div
                        key={event.id}
                        className={`text-xs p-1 rounded truncate ${event.color} text-white`}
                        title={`${event.title} - ${event.startTime}`}
                      >
                        {event.title}
                      </div>
                    ))}
                    {dayEvents.length > 3 && (
                      <div className="text-xs text-muted-foreground">
                        +{dayEvents.length - 3} more
                      </div>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        </CardContent>
      </Card>

      {/* Selected Date Events */}
      {selectedDate && (
        <Card>
          <CardHeader>
            <CardTitle>Events for {format(selectedDate, "EEEE, MMMM d, yyyy")}</CardTitle>
            <CardDescription>
              {getEventsForDate(selectedDate).length} event(s) scheduled
            </CardDescription>
          </CardHeader>
          <CardContent>
            {getEventsForDate(selectedDate).length === 0 ? (
              <div className="text-center py-8 text-muted-foreground">
                <CalendarIcon className="w-12 h-12 mx-auto mb-4" />
                <p>No events scheduled for this date</p>
                {roleCanCreate && (
                  <Button 
                    variant="outline" 
                    className="mt-2"
                    onClick={() => setShowAddEvent(true)}
                  >
                    <Plus className="w-4 h-4 mr-2" />
                    Add Event
                  </Button>
                )}
              </div>
            ) : (
              <div className="space-y-3">
                {getEventsForDate(selectedDate)
                  .sort((a, b) => a.startTime.localeCompare(b.startTime))
                  .map(event => (
                    <div
                      key={event.id}
                      className={`p-3 rounded-lg border ${event.color} text-white`}
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <h3 className="font-medium mb-1">{event.title}</h3>
                          {event.description && (
                            <p className="text-sm opacity-90 mb-2">{event.description}</p>
                          )}
                          <div className="flex items-center gap-4 text-sm opacity-90">
                            <span className="flex items-center gap-1">
                              <Clock className="w-3 h-3" />
                              {event.startTime} - {event.endTime}
                            </span>
                            {event.location && (
                              <span className="flex items-center gap-1">
                                <MapPin className="w-3 h-3" />
                                {event.location}
                              </span>
                            )}
                            {event.attendees && event.attendees.length > 0 && (
                              <span className="flex items-center gap-1">
                                <Users className="w-3 h-3" />
                                {event.attendees.length} attendee(s)
                              </span>
                            )}
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge 
                            variant="outline" 
                            className={`text-xs ${getEventPriorityColor(event.priority)}`}
                          >
                            {event.priority}
                          </Badge>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => deleteEvent(event.id)}
                            className="h-8 w-8 p-0 text-white hover:bg-white/20"
                          >
                            ×
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {/* Upcoming Events */}
      <Card>
        <CardHeader>
          <CardTitle>Upcoming Events</CardTitle>
          <CardDescription>Next 7 days</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {events
              .filter(event => event.date > new Date())
              .sort((a, b) => a.date.getTime() - b.date.getTime())
              .slice(0, 5)
              .map(event => (
                <div key={event.id} className="flex items-center gap-3 p-3 rounded-lg border hover:bg-muted/50">
                  <div className={`w-3 h-3 rounded-full ${event.color}`} />
                  <div className="flex-1">
                    <h4 className="font-medium">{event.title}</h4>
                    <p className="text-sm text-muted-foreground">
                      {format(event.date, "MMM d")} • {event.startTime} - {event.endTime}
                    </p>
                  </div>
                  <Badge 
                    variant="outline" 
                    className={`text-xs ${getEventPriorityColor(event.priority)}`}
                  >
                    {event.priority}
                  </Badge>
                </div>
              ))}
            {events.filter(event => event.date > new Date()).length === 0 && (
              <div className="text-center py-6 text-muted-foreground">
                <p>No upcoming events</p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
