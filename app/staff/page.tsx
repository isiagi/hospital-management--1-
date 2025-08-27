"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { ChevronDown, Plus, Search } from "lucide-react"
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
import { SidebarInset, SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar"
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

export default function StaffPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [open, setOpen] = useState(false)

  const filteredStaff = staff.filter(
    (member) =>
      member.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      member.role.toLowerCase().includes(searchTerm.toLowerCase()) ||
      member.department.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  // Filter staff by role
  const doctors = staff.filter((member) => member.role === "Doctor")
  const nurses = staff.filter((member) => member.role === "Nurse")
  const administrative = staff.filter((member) => member.role === "Receptionist" || member.role === "Administrator")
  const laboratory = staff.filter((member) => member.role === "Lab Technician")

  const renderStaffTable = (staffList: typeof staff) => (
    <div className="overflow-x-auto">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Name</TableHead>
            <TableHead className="hidden md:table-cell">Role</TableHead>
            <TableHead className="hidden lg:table-cell">Department</TableHead>
            <TableHead className="hidden sm:table-cell">Contact</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {staffList.map((member) => (
            <TableRow key={member.id}>
              <TableCell className="font-medium">{member.name}</TableCell>
              <TableCell className="hidden md:table-cell">{member.role}</TableCell>
              <TableCell className="hidden lg:table-cell">{member.department}</TableCell>
              <TableCell className="hidden sm:table-cell">{member.contact}</TableCell>
              <TableCell>
                <div
                  className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                    member.status === "Active"
                      ? "bg-green-100 text-green-800"
                      : member.status === "On Leave"
                        ? "bg-yellow-100 text-yellow-800"
                        : "bg-red-100 text-red-800"
                  }`}
                >
                  {member.status}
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
                    <DropdownMenuItem>View Profile</DropdownMenuItem>
                    <DropdownMenuItem>Edit Details</DropdownMenuItem>
                    <DropdownMenuItem>View Schedule</DropdownMenuItem>
                    <DropdownMenuItem>Manage Permissions</DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )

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
                  <BreadcrumbPage>Staff</BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
          </div>
        </header>
        <div className="flex flex-1 flex-col gap-4 p-4 pt-0">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6 gap-4">
            <h1 className="text-2xl font-bold">Staff Management</h1>
            <div className="flex items-center gap-2">
              <Dialog open={open} onOpenChange={setOpen}>
                <DialogTrigger asChild>
                  <Button size="sm" className="w-full sm:w-auto">
                    <Plus className="mr-2 h-4 w-4" />
                    Add Staff Member
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Add New Staff Member</DialogTitle>
                    <DialogDescription>
                      Enter the staff member's information to add them to the system.
                    </DialogDescription>
                  </DialogHeader>
                  <div className="grid gap-4 py-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="grid gap-2">
                        <Label htmlFor="first-name">First name</Label>
                        <Input id="first-name" />
                      </div>
                      <div className="grid gap-2">
                        <Label htmlFor="last-name">Last name</Label>
                        <Input id="last-name" />
                      </div>
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="email">Email</Label>
                      <Input id="email" type="email" />
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="phone">Phone</Label>
                      <Input id="phone" type="tel" />
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="grid gap-2">
                        <Label htmlFor="role">Role</Label>
                        <Select>
                          <SelectTrigger id="role">
                            <SelectValue placeholder="Select role" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="doctor">Doctor</SelectItem>
                            <SelectItem value="nurse">Nurse</SelectItem>
                            <SelectItem value="receptionist">Receptionist</SelectItem>
                            <SelectItem value="admin">Administrator</SelectItem>
                            <SelectItem value="lab">Lab Technician</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="grid gap-2">
                        <Label htmlFor="department">Department</Label>
                        <Select>
                          <SelectTrigger id="department">
                            <SelectValue placeholder="Select" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="general">General Medicine</SelectItem>
                            <SelectItem value="cardiology">Cardiology</SelectItem>
                            <SelectItem value="pediatrics">Pediatrics</SelectItem>
                            <SelectItem value="neurology">Neurology</SelectItem>
                            <SelectItem value="admin">Administration</SelectItem>
                            <SelectItem value="lab">Laboratory</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="address">Address</Label>
                      <Input id="address" />
                    </div>
                  </div>
                  <DialogFooter>
                    <Button variant="outline" onClick={() => setOpen(false)}>
                      Cancel
                    </Button>
                    <Button onClick={() => setOpen(false)}>Add Staff</Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            </div>
          </div>
          <Tabs defaultValue="all" className="w-full">
            <TabsList className="mb-4 w-full sm:w-auto grid grid-cols-2 sm:grid-cols-5 sm:flex">
              <TabsTrigger value="all">All Staff ({staff.length})</TabsTrigger>
              <TabsTrigger value="doctors">Doctors ({doctors.length})</TabsTrigger>
              <TabsTrigger value="nurses">Nurses ({nurses.length})</TabsTrigger>
              <TabsTrigger value="admin">Administrative ({administrative.length})</TabsTrigger>
              <TabsTrigger value="lab">Laboratory ({laboratory.length})</TabsTrigger>
            </TabsList>

            <TabsContent value="all">
              <Card>
                <CardHeader className="pb-3">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <CardTitle>Staff Directory</CardTitle>
                    <div className="relative w-full sm:w-64">
                      <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                      <Input
                        placeholder="Search staff..."
                        className="pl-8"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                      />
                    </div>
                  </div>
                  <CardDescription>Manage your staff members and their information.</CardDescription>
                </CardHeader>
                <CardContent className="px-0 sm:px-6">{renderStaffTable(filteredStaff)}</CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="doctors">
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle>Medical Doctors</CardTitle>
                  <CardDescription>All doctors and physicians in the clinic.</CardDescription>
                </CardHeader>
                <CardContent className="px-0 sm:px-6">{renderStaffTable(doctors)}</CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="nurses">
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle>Nursing Staff</CardTitle>
                  <CardDescription>All registered nurses and nursing assistants.</CardDescription>
                </CardHeader>
                <CardContent className="px-0 sm:px-6">{renderStaffTable(nurses)}</CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="admin">
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle>Administrative Staff</CardTitle>
                  <CardDescription>Receptionists, administrators, and support staff.</CardDescription>
                </CardHeader>
                <CardContent className="px-0 sm:px-6">{renderStaffTable(administrative)}</CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="lab">
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle>Laboratory Staff</CardTitle>
                  <CardDescription>Lab technicians and laboratory specialists.</CardDescription>
                </CardHeader>
                <CardContent className="px-0 sm:px-6">{renderStaffTable(laboratory)}</CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </SidebarInset>
    </SidebarProvider>
  )
}

const staff = [
  {
    id: 1,
    name: "Dr. Sarah Williams",
    role: "Doctor",
    specialty: "General Medicine",
    department: "General Medicine",
    contact: "(555) 123-4567",
    status: "Active",
  },
  {
    id: 2,
    name: "Dr. David Martinez",
    role: "Doctor",
    specialty: "Cardiology",
    department: "Cardiology",
    contact: "(555) 234-5678",
    status: "Active",
  },
  {
    id: 3,
    name: "Dr. Jennifer Taylor",
    role: "Doctor",
    specialty: "Pediatrics",
    department: "Pediatrics",
    contact: "(555) 345-6789",
    status: "On Leave",
  },
  {
    id: 4,
    name: "Dr. Mark Anderson",
    role: "Doctor",
    specialty: "Neurology",
    department: "Neurology",
    contact: "(555) 456-7890",
    status: "Active",
  },
  {
    id: 5,
    name: "Dr. Lisa Chen",
    role: "Doctor",
    specialty: "Dermatology",
    department: "Dermatology",
    contact: "(555) 567-8901",
    status: "Active",
  },
  {
    id: 6,
    name: "Dr. Robert Johnson",
    role: "Doctor",
    specialty: "Orthopedics",
    department: "Orthopedics",
    contact: "(555) 678-9012",
    status: "Active",
  },
  {
    id: 7,
    name: "Nurse Emily Johnson",
    role: "Nurse",
    department: "General Medicine",
    contact: "(555) 789-0123",
    status: "Active",
  },
  {
    id: 8,
    name: "Nurse Michael Brown",
    role: "Nurse",
    department: "Cardiology",
    contact: "(555) 890-1234",
    status: "Active",
  },
  {
    id: 9,
    name: "Nurse Jessica Lee",
    role: "Nurse",
    department: "Pediatrics",
    contact: "(555) 901-2345",
    status: "Active",
  },
  {
    id: 10,
    name: "Nurse Amanda Davis",
    role: "Nurse",
    department: "Emergency",
    contact: "(555) 012-3456",
    status: "Active",
  },
  {
    id: 11,
    name: "Nurse Kevin Wilson",
    role: "Nurse",
    department: "Surgery",
    contact: "(555) 123-4567",
    status: "On Leave",
  },
  {
    id: 12,
    name: "Rebecca Wilson",
    role: "Receptionist",
    department: "Administration",
    contact: "(555) 234-5678",
    status: "Active",
  },
  {
    id: 13,
    name: "Thomas Clark",
    role: "Administrator",
    department: "Administration",
    contact: "(555) 345-6789",
    status: "Active",
  },
  {
    id: 14,
    name: "Sarah Mitchell",
    role: "Receptionist",
    department: "Administration",
    contact: "(555) 456-7890",
    status: "Active",
  },
  {
    id: 15,
    name: "Lisa Rodriguez",
    role: "Lab Technician",
    specialty: "Hematology",
    department: "Laboratory",
    contact: "(555) 567-8901",
    status: "Active",
  },
  {
    id: 16,
    name: "John Peterson",
    role: "Lab Technician",
    specialty: "Microbiology",
    department: "Laboratory",
    contact: "(555) 678-9012",
    status: "Active",
  },
  {
    id: 17,
    name: "Maria Sanchez",
    role: "Lab Technician",
    specialty: "Biochemistry",
    department: "Laboratory",
    contact: "(555) 789-0123",
    status: "On Leave",
  },
  {
    id: 18,
    name: "David Kim",
    role: "Lab Technician",
    specialty: "Pathology",
    department: "Laboratory",
    contact: "(555) 890-1234",
    status: "Active",
  },
]
