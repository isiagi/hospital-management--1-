"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Calendar, ChevronDown, Plus } from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { SidebarProvider, SidebarTrigger, SidebarInset } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/app-sidebar"
import { Separator } from "@/components/ui/separator"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { Textarea } from "@/components/ui/textarea"

export default function AppointmentsPage() {
  const [open, setOpen] = useState(false)
  const [userRole, setUserRole] = useState("")
  const [formData, setFormData] = useState({
    patient: "",
    doctor: "",
    date: "",
    time: "",
    type: "",
    notes: "",
  })

  useEffect(() => {
    // Get user role from cookies
    const cookies = document.cookie.split(";")
    const roleCookie = cookies.find((c) => c.trim().startsWith("user_role="))
    if (roleCookie) {
      setUserRole(roleCookie.split("=")[1])
    }
  }, [])

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleCreateAppointment = () => {
    // In a real app, this would create the appointment
    console.log("Creating appointment:", formData)
    setOpen(false)
    setFormData({
      patient: "",
      doctor: "",
      date: "",
      time: "",
      type: "",
      notes: "",
    })
  }

  const canCreateAppointments = userRole === "admin" || userRole === "receptionist"

  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <header className="flex h-16 shrink-0 items-center gap-2 transition-[width,height] ease-linear group-has-[[data-collapsible=icon]]/sidebar-wrapper:h-12">
          <div className="flex items-center gap-2 px-4">
            <SidebarTrigger className="-ml-1" />
            <Separator orientation="vertical" className="mr-2 h-4" />
            <Breadcrumb>
              <BreadcrumbList>
                <BreadcrumbItem className="hidden md:block">
                  <BreadcrumbLink href="/">MediCare Clinic</BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator className="hidden md:block" />
                <BreadcrumbItem>
                  <BreadcrumbPage>Appointments</BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
          </div>
        </header>
        <div className="flex flex-1 flex-col gap-4 p-4 pt-0">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6 gap-4">
            <h1 className="text-2xl font-bold">Appointment Management</h1>
            <div className="flex items-center gap-2">
              {canCreateAppointments && (
                <Dialog open={open} onOpenChange={setOpen}>
                  <DialogTrigger asChild>
                    <Button size="sm" className="w-full sm:w-auto">
                      <Plus className="mr-2 h-4 w-4" />
                      New Appointment
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-md">
                    <DialogHeader>
                      <DialogTitle>Schedule New Appointment</DialogTitle>
                      <DialogDescription>Fill in the details to schedule a new patient appointment.</DialogDescription>
                    </DialogHeader>
                    <div className="grid gap-4 py-4">
                      <div className="grid gap-2">
                        <Label htmlFor="patient">Patient</Label>
                        <Select onValueChange={(value) => handleInputChange("patient", value)}>
                          <SelectTrigger id="patient">
                            <SelectValue placeholder="Select patient" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="emma">Emma Thompson</SelectItem>
                            <SelectItem value="james">James Wilson</SelectItem>
                            <SelectItem value="sophia">Sophia Garcia</SelectItem>
                            <SelectItem value="michael">Michael Chen</SelectItem>
                            <SelectItem value="olivia">Olivia Davis</SelectItem>
                            <SelectItem value="robert">Robert Johnson</SelectItem>
                            <SelectItem value="ava">Ava Miller</SelectItem>
                            <SelectItem value="william">William Brown</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="grid gap-2">
                        <Label htmlFor="doctor">Doctor</Label>
                        <Select onValueChange={(value) => handleInputChange("doctor", value)}>
                          <SelectTrigger id="doctor">
                            <SelectValue placeholder="Select doctor" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="williams">Dr. Sarah Williams (General Medicine)</SelectItem>
                            <SelectItem value="martinez">Dr. David Martinez (Cardiology)</SelectItem>
                            <SelectItem value="taylor">Dr. Jennifer Taylor (Pediatrics)</SelectItem>
                            <SelectItem value="anderson">Dr. Mark Anderson (Neurology)</SelectItem>
                            <SelectItem value="chen">Dr. Lisa Chen (Dermatology)</SelectItem>
                            <SelectItem value="johnson">Dr. Robert Johnson (Orthopedics)</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="grid gap-2">
                          <Label htmlFor="date">Date</Label>
                          <Input
                            id="date"
                            type="date"
                            value={formData.date}
                            onChange={(e) => handleInputChange("date", e.target.value)}
                          />
                        </div>
                        <div className="grid gap-2">
                          <Label htmlFor="time">Time</Label>
                          <Input
                            id="time"
                            type="time"
                            value={formData.time}
                            onChange={(e) => handleInputChange("time", e.target.value)}
                          />
                        </div>
                      </div>
                      <div className="grid gap-2">
                        <Label htmlFor="type">Appointment Type</Label>
                        <Select onValueChange={(value) => handleInputChange("type", value)}>
                          <SelectTrigger id="type">
                            <SelectValue placeholder="Select type" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="checkup">Regular Checkup</SelectItem>
                            <SelectItem value="followup">Follow-up</SelectItem>
                            <SelectItem value="emergency">Emergency</SelectItem>
                            <SelectItem value="consultation">Consultation</SelectItem>
                            <SelectItem value="procedure">Procedure</SelectItem>
                            <SelectItem value="screening">Health Screening</SelectItem>
                            <SelectItem value="vaccination">Vaccination</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="grid gap-2">
                        <Label htmlFor="notes">Notes</Label>
                        <Textarea
                          id="notes"
                          placeholder="Any special instructions or notes"
                          value={formData.notes}
                          onChange={(e) => handleInputChange("notes", e.target.value)}
                        />
                      </div>
                    </div>
                    <DialogFooter>
                      <Button variant="outline" onClick={() => setOpen(false)}>
                        Cancel
                      </Button>
                      <Button onClick={handleCreateAppointment}>Schedule</Button>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>
              )}
            </div>
          </div>
          <Tabs defaultValue="upcoming" className="w-full">
            <TabsList className="mb-4 w-full sm:w-auto grid grid-cols-3 sm:flex">
              <TabsTrigger value="upcoming">Upcoming</TabsTrigger>
              <TabsTrigger value="today">Today</TabsTrigger>
              <TabsTrigger value="past">Past</TabsTrigger>
            </TabsList>
            <TabsContent value="upcoming">
              <Card>
                <CardHeader className="pb-3">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <CardTitle>Upcoming Appointments</CardTitle>
                    <div className="flex items-center gap-2">
                      <Button variant="outline" size="sm" className="w-full sm:w-auto bg-transparent">
                        <Calendar className="mr-2 h-4 w-4" />
                        Calendar View
                      </Button>
                    </div>
                  </div>
                  <CardDescription>Scheduled appointments for the coming days.</CardDescription>
                </CardHeader>
                <CardContent className="px-0 sm:px-6">
                  <div className="overflow-x-auto">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Date</TableHead>
                          <TableHead>Time</TableHead>
                          <TableHead>Patient</TableHead>
                          <TableHead className="hidden md:table-cell">Doctor</TableHead>
                          <TableHead className="hidden lg:table-cell">Type</TableHead>
                          <TableHead className="hidden sm:table-cell">Status</TableHead>
                          <TableHead>Actions</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {upcomingAppointments.map((appointment) => (
                          <TableRow key={appointment.id}>
                            <TableCell>{appointment.date}</TableCell>
                            <TableCell>{appointment.time}</TableCell>
                            <TableCell>{appointment.patient}</TableCell>
                            <TableCell className="hidden md:table-cell">{appointment.doctor}</TableCell>
                            <TableCell className="hidden lg:table-cell">{appointment.type}</TableCell>
                            <TableCell className="hidden sm:table-cell">
                              <div
                                className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                                  appointment.status === "Confirmed"
                                    ? "bg-green-100 text-green-800"
                                    : "bg-yellow-100 text-yellow-800"
                                }`}
                              >
                                {appointment.status}
                              </div>
                            </TableCell>
                            <TableCell>
                              <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                  <Button variant="ghost" size="sm">
                                    <span className="sr-only sm:not-sr-only sm:mr-2">Actions</span>
                                    <ChevronDown className="h-4 w-4" />
                                  </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent align="end">
                                  <DropdownMenuItem>View Details</DropdownMenuItem>
                                  {canCreateAppointments && (
                                    <>
                                      <DropdownMenuItem>Edit Appointment</DropdownMenuItem>
                                      <DropdownMenuItem>Reschedule</DropdownMenuItem>
                                      <DropdownMenuItem>Cancel</DropdownMenuItem>
                                    </>
                                  )}
                                  <DropdownMenuItem>Send Reminder</DropdownMenuItem>
                                </DropdownMenuContent>
                              </DropdownMenu>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
            <TabsContent value="today">
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle>Today's Appointments</CardTitle>
                  <CardDescription>All appointments scheduled for today.</CardDescription>
                </CardHeader>
                <CardContent className="px-0 sm:px-6">
                  <div className="overflow-x-auto">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Time</TableHead>
                          <TableHead>Patient</TableHead>
                          <TableHead className="hidden md:table-cell">Doctor</TableHead>
                          <TableHead className="hidden lg:table-cell">Type</TableHead>
                          <TableHead className="hidden sm:table-cell">Status</TableHead>
                          <TableHead>Actions</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {todayAppointments.map((appointment) => (
                          <TableRow key={appointment.id}>
                            <TableCell>{appointment.time}</TableCell>
                            <TableCell>{appointment.patient}</TableCell>
                            <TableCell className="hidden md:table-cell">{appointment.doctor}</TableCell>
                            <TableCell className="hidden lg:table-cell">{appointment.type}</TableCell>
                            <TableCell className="hidden sm:table-cell">
                              <div
                                className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                                  appointment.status === "In Progress"
                                    ? "bg-blue-100 text-blue-800"
                                    : appointment.status === "Completed"
                                      ? "bg-green-100 text-green-800"
                                      : appointment.status === "Waiting"
                                        ? "bg-yellow-100 text-yellow-800"
                                        : "bg-red-100 text-red-800"
                                }`}
                              >
                                {appointment.status}
                              </div>
                            </TableCell>
                            <TableCell>
                              <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                  <Button variant="ghost" size="sm">
                                    <span className="sr-only sm:not-sr-only sm:mr-2">Actions</span>
                                    <ChevronDown className="h-4 w-4" />
                                  </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent align="end">
                                  {canCreateAppointments && (
                                    <>
                                      <DropdownMenuItem>Check In</DropdownMenuItem>
                                      <DropdownMenuItem>Start Appointment</DropdownMenuItem>
                                      <DropdownMenuItem>Complete</DropdownMenuItem>
                                      <DropdownMenuItem>Reschedule</DropdownMenuItem>
                                      <DropdownMenuItem>Cancel</DropdownMenuItem>
                                    </>
                                  )}
                                  <DropdownMenuItem>View Details</DropdownMenuItem>
                                </DropdownMenuContent>
                              </DropdownMenu>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
            <TabsContent value="past">
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle>Past Appointments</CardTitle>
                  <CardDescription>History of completed appointments.</CardDescription>
                </CardHeader>
                <CardContent className="px-0 sm:px-6">
                  <div className="overflow-x-auto">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Date</TableHead>
                          <TableHead>Time</TableHead>
                          <TableHead>Patient</TableHead>
                          <TableHead className="hidden md:table-cell">Doctor</TableHead>
                          <TableHead className="hidden lg:table-cell">Type</TableHead>
                          <TableHead className="hidden sm:table-cell">Status</TableHead>
                          <TableHead>Actions</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {pastAppointments.map((appointment) => (
                          <TableRow key={appointment.id}>
                            <TableCell>{appointment.date}</TableCell>
                            <TableCell>{appointment.time}</TableCell>
                            <TableCell>{appointment.patient}</TableCell>
                            <TableCell className="hidden md:table-cell">{appointment.doctor}</TableCell>
                            <TableCell className="hidden lg:table-cell">{appointment.type}</TableCell>
                            <TableCell className="hidden sm:table-cell">
                              <div className="inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold bg-green-100 text-green-800">
                                {appointment.status}
                              </div>
                            </TableCell>
                            <TableCell>
                              <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                  <Button variant="ghost" size="sm">
                                    <span className="sr-only sm:not-sr-only sm:mr-2">Actions</span>
                                    <ChevronDown className="h-4 w-4" />
                                  </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent align="end">
                                  <DropdownMenuItem>View Details</DropdownMenuItem>
                                  <DropdownMenuItem>View Medical Record</DropdownMenuItem>
                                  <DropdownMenuItem>Schedule Follow-up</DropdownMenuItem>
                                </DropdownMenuContent>
                              </DropdownMenu>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </SidebarInset>
    </SidebarProvider>
  )
}

const upcomingAppointments = [
  {
    id: 1,
    date: "May 13, 2025",
    time: "09:00 AM",
    patient: "Emma Thompson",
    doctor: "Dr. Sarah Williams",
    type: "Follow-up",
    status: "Confirmed",
  },
  {
    id: 2,
    date: "May 13, 2025",
    time: "10:30 AM",
    patient: "James Wilson",
    doctor: "Dr. David Martinez",
    type: "Consultation",
    status: "Pending",
  },
  {
    id: 3,
    date: "May 13, 2025",
    time: "02:15 PM",
    patient: "Sophia Garcia",
    doctor: "Dr. Jennifer Taylor",
    type: "Prenatal Checkup",
    status: "Confirmed",
  },
  {
    id: 4,
    date: "May 14, 2025",
    time: "11:00 AM",
    patient: "Michael Chen",
    doctor: "Dr. Mark Anderson",
    type: "Blood Test",
    status: "Confirmed",
  },
  {
    id: 5,
    date: "May 14, 2025",
    time: "03:30 PM",
    patient: "Olivia Davis",
    doctor: "Dr. Sarah Williams",
    type: "Regular Checkup",
    status: "Pending",
  },
]

const todayAppointments = [
  {
    id: 1,
    time: "08:30 AM",
    patient: "Robert Johnson",
    doctor: "Dr. Sarah Williams",
    type: "Regular Checkup",
    status: "Completed",
  },
  {
    id: 2,
    time: "09:15 AM",
    patient: "Ava Miller",
    doctor: "Dr. David Martinez",
    type: "Follow-up",
    status: "Completed",
  },
  {
    id: 3,
    time: "10:30 AM",
    patient: "William Brown",
    doctor: "Dr. Jennifer Taylor",
    type: "Consultation",
    status: "In Progress",
  },
  {
    id: 4,
    time: "11:45 AM",
    patient: "Olivia Davis",
    doctor: "Dr. Mark Anderson",
    type: "Procedure",
    status: "Waiting",
  },
  {
    id: 5,
    time: "02:00 PM",
    patient: "James Wilson",
    doctor: "Dr. Sarah Williams",
    type: "Emergency",
    status: "Waiting",
  },
  {
    id: 6,
    time: "03:30 PM",
    patient: "Sophia Garcia",
    doctor: "Dr. David Martinez",
    type: "Prenatal Checkup",
    status: "Scheduled",
  },
]

const pastAppointments = [
  {
    id: 1,
    date: "May 10, 2025",
    time: "10:00 AM",
    patient: "Emma Thompson",
    doctor: "Dr. Sarah Williams",
    type: "Regular Checkup",
    status: "Completed",
  },
  {
    id: 2,
    date: "May 9, 2025",
    time: "02:30 PM",
    patient: "James Wilson",
    doctor: "Dr. David Martinez",
    type: "Follow-up",
    status: "Completed",
  },
  {
    id: 3,
    date: "May 8, 2025",
    time: "11:15 AM",
    patient: "Sophia Garcia",
    doctor: "Dr. Jennifer Taylor",
    type: "Prenatal Checkup",
    status: "Completed",
  },
  {
    id: 4,
    date: "May 7, 2025",
    time: "09:45 AM",
    patient: "Michael Chen",
    doctor: "Dr. Mark Anderson",
    type: "Blood Test",
    status: "Completed",
  },
  {
    id: 5,
    date: "May 6, 2025",
    time: "03:00 PM",
    patient: "Olivia Davis",
    doctor: "Dr. Sarah Williams",
    type: "Consultation",
    status: "Completed",
  },
]
