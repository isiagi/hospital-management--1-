"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Calendar, Clock, User, CheckCircle } from "lucide-react"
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
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"

export default function DoctorDashboard() {
  const [doctorName, setDoctorName] = useState("")
  const [doctorId, setDoctorId] = useState("")
  const [selectedAppointment, setSelectedAppointment] = useState<any>(null)
  const [confirmDialog, setConfirmDialog] = useState(false)

  useEffect(() => {
    // Get doctor info from cookies
    const cookies = document.cookie.split(";")
    const nameCookie = cookies.find((c) => c.trim().startsWith("user_name="))
    const idCookie = cookies.find((c) => c.trim().startsWith("user_id="))

    if (nameCookie) {
      setDoctorName(decodeURIComponent(nameCookie.split("=")[1]))
    }
    if (idCookie) {
      setDoctorId(idCookie.split("=")[1])
    }
  }, [])

  // Filter appointments for the current doctor
  const doctorAppointments = allAppointments.filter(
    (apt) => apt.doctorId === doctorId || apt.doctor.includes(doctorName.split(" ")[1] || ""),
  )

  const todayAppointments = doctorAppointments.filter((apt) => apt.date === "Today")
  const upcomingAppointments = doctorAppointments.filter((apt) => apt.date !== "Today")

  const handleConfirmAppointment = (appointment: any) => {
    setSelectedAppointment(appointment)
    setConfirmDialog(true)
  }

  const confirmAppointment = () => {
    // In a real app, this would update the appointment status
    console.log("Confirming appointment:", selectedAppointment)
    setConfirmDialog(false)
    setSelectedAppointment(null)
  }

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
                  <BreadcrumbPage>Doctor Dashboard</BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
          </div>
        </header>
        <div className="flex flex-1 flex-col gap-4 p-4 pt-0">
          <div className="flex flex-col gap-4">
            <div>
              <h1 className="text-2xl font-bold">Welcome, {doctorName}</h1>
              <p className="text-muted-foreground">Manage your appointments and patient consultations</p>
            </div>

            {/* Quick Stats */}
            <div className="grid gap-4 md:grid-cols-3">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Today's Appointments</CardTitle>
                  <Calendar className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{todayAppointments.length}</div>
                  <p className="text-xs text-muted-foreground">
                    {todayAppointments.filter((apt) => apt.status === "Confirmed").length} confirmed
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Upcoming This Week</CardTitle>
                  <Clock className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{upcomingAppointments.length}</div>
                  <p className="text-xs text-muted-foreground">
                    Next: {upcomingAppointments[0]?.time || "No appointments"}
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Patients Today</CardTitle>
                  <User className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{new Set(todayAppointments.map((apt) => apt.patient)).size}</div>
                  <p className="text-xs text-muted-foreground">Unique patients</p>
                </CardContent>
              </Card>
            </div>

            {/* Today's Appointments */}
            <Card>
              <CardHeader>
                <CardTitle>Today's Schedule</CardTitle>
                <CardDescription>Your appointments for today</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Time</TableHead>
                        <TableHead>Patient</TableHead>
                        <TableHead>Type</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {todayAppointments.map((appointment) => (
                        <TableRow key={appointment.id}>
                          <TableCell className="font-medium">{appointment.time}</TableCell>
                          <TableCell>{appointment.patient}</TableCell>
                          <TableCell>{appointment.type}</TableCell>
                          <TableCell>
                            <div
                              className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                                appointment.status === "Confirmed"
                                  ? "bg-green-100 text-green-800"
                                  : appointment.status === "Pending"
                                    ? "bg-yellow-100 text-yellow-800"
                                    : "bg-blue-100 text-blue-800"
                              }`}
                            >
                              {appointment.status}
                            </div>
                          </TableCell>
                          <TableCell>
                            <div className="flex gap-2">
                              {appointment.status === "Pending" && (
                                <Button
                                  size="sm"
                                  variant="outline"
                                  onClick={() => handleConfirmAppointment(appointment)}
                                >
                                  <CheckCircle className="h-4 w-4 mr-1" />
                                  Confirm
                                </Button>
                              )}
                              <Button size="sm" variant="outline">
                                View Details
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>

            {/* Upcoming Appointments */}
            <Card>
              <CardHeader>
                <CardTitle>Upcoming Appointments</CardTitle>
                <CardDescription>Your scheduled appointments for the coming days</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Date</TableHead>
                        <TableHead>Time</TableHead>
                        <TableHead>Patient</TableHead>
                        <TableHead>Type</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {upcomingAppointments.map((appointment) => (
                        <TableRow key={appointment.id}>
                          <TableCell>{appointment.date}</TableCell>
                          <TableCell className="font-medium">{appointment.time}</TableCell>
                          <TableCell>{appointment.patient}</TableCell>
                          <TableCell>{appointment.type}</TableCell>
                          <TableCell>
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
                            <div className="flex gap-2">
                              {appointment.status === "Pending" && (
                                <Button
                                  size="sm"
                                  variant="outline"
                                  onClick={() => handleConfirmAppointment(appointment)}
                                >
                                  <CheckCircle className="h-4 w-4 mr-1" />
                                  Confirm
                                </Button>
                              )}
                              <Button size="sm" variant="outline">
                                Reschedule
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Confirmation Dialog */}
        <Dialog open={confirmDialog} onOpenChange={setConfirmDialog}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Confirm Appointment</DialogTitle>
              <DialogDescription>Confirm the appointment details and add any notes if needed.</DialogDescription>
            </DialogHeader>
            {selectedAppointment && (
              <div className="grid gap-4 py-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>Patient</Label>
                    <Input value={selectedAppointment.patient} readOnly />
                  </div>
                  <div>
                    <Label>Date & Time</Label>
                    <Input value={`${selectedAppointment.date} ${selectedAppointment.time}`} readOnly />
                  </div>
                </div>
                <div>
                  <Label>Appointment Type</Label>
                  <Input value={selectedAppointment.type} readOnly />
                </div>
                <div>
                  <Label>Notes (Optional)</Label>
                  <Textarea placeholder="Add any notes or special instructions..." />
                </div>
              </div>
            )}
            <DialogFooter>
              <Button variant="outline" onClick={() => setConfirmDialog(false)}>
                Cancel
              </Button>
              <Button onClick={confirmAppointment}>Confirm Appointment</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </SidebarInset>
    </SidebarProvider>
  )
}

// Sample appointments data with doctor assignments
const allAppointments = [
  {
    id: 1,
    date: "Today",
    time: "09:00 AM",
    patient: "Emma Thompson",
    doctor: "Dr. Sarah Williams",
    doctorId: "dr_williams",
    type: "Follow-up",
    status: "Confirmed",
  },
  {
    id: 2,
    date: "Today",
    time: "10:30 AM",
    patient: "James Wilson",
    doctor: "Dr. Sarah Williams",
    doctorId: "dr_williams",
    type: "Consultation",
    status: "Pending",
  },
  {
    id: 3,
    date: "Today",
    time: "02:15 PM",
    patient: "Michael Chen",
    doctor: "Dr. David Martinez",
    doctorId: "dr_martinez",
    type: "Cardiology Checkup",
    status: "Confirmed",
  },
  {
    id: 4,
    date: "May 13, 2025",
    time: "11:00 AM",
    patient: "Sophia Garcia",
    doctor: "Dr. Sarah Williams",
    doctorId: "dr_williams",
    type: "Regular Checkup",
    status: "Pending",
  },
  {
    id: 5,
    date: "May 14, 2025",
    time: "03:30 PM",
    patient: "Olivia Davis",
    doctor: "Dr. David Martinez",
    doctorId: "dr_martinez",
    type: "Cardiology Consultation",
    status: "Confirmed",
  },
]
