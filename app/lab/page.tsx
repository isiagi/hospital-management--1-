"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { ChevronDown, Download, FileText, Plus, Search, TestTube } from "lucide-react"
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
import { Badge } from "@/components/ui/badge"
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

export default function LabPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [open, setOpen] = useState(false)

  const filteredTests = labTests.filter(
    (test) =>
      test.patientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      test.testName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      test.testId.toString().includes(searchTerm) ||
      test.status.toLowerCase().includes(searchTerm.toLowerCase()),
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
                  <BreadcrumbPage>Laboratory</BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
          </div>
        </header>
        <div className="flex flex-1 flex-col gap-4 p-4 pt-0">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6 gap-4">
            <h1 className="text-2xl font-bold">Laboratory Management</h1>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" className="hidden sm:flex bg-transparent">
                <Download className="mr-2 h-4 w-4" />
                Export
              </Button>
              <Dialog open={open} onOpenChange={setOpen}>
                <DialogTrigger asChild>
                  <Button size="sm" className="w-full sm:w-auto">
                    <Plus className="mr-2 h-4 w-4" />
                    New Lab Test
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Request New Lab Test</DialogTitle>
                    <DialogDescription>
                      Fill in the details to request a new laboratory test for a patient.
                    </DialogDescription>
                  </DialogHeader>
                  <div className="grid gap-4 py-4">
                    <div className="grid gap-2">
                      <Label htmlFor="patient">Patient</Label>
                      <Select>
                        <SelectTrigger id="patient">
                          <SelectValue placeholder="Select patient" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="emma">Emma Thompson</SelectItem>
                          <SelectItem value="james">James Wilson</SelectItem>
                          <SelectItem value="sophia">Sophia Garcia</SelectItem>
                          <SelectItem value="michael">Michael Chen</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="test-type">Test Type</Label>
                      <Select>
                        <SelectTrigger id="test-type">
                          <SelectValue placeholder="Select test type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="blood">Complete Blood Count (CBC)</SelectItem>
                          <SelectItem value="urinalysis">Urinalysis</SelectItem>
                          <SelectItem value="lipid">Lipid Panel</SelectItem>
                          <SelectItem value="glucose">Blood Glucose</SelectItem>
                          <SelectItem value="liver">Liver Function</SelectItem>
                          <SelectItem value="kidney">Kidney Function</SelectItem>
                          <SelectItem value="thyroid">Thyroid Function</SelectItem>
                          <SelectItem value="covid">COVID-19 Test</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="doctor">Requesting Doctor</Label>
                      <Select>
                        <SelectTrigger id="doctor">
                          <SelectValue placeholder="Select doctor" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="williams">Dr. Sarah Williams</SelectItem>
                          <SelectItem value="martinez">Dr. David Martinez</SelectItem>
                          <SelectItem value="taylor">Dr. Jennifer Taylor</SelectItem>
                          <SelectItem value="anderson">Dr. Mark Anderson</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="priority">Priority</Label>
                      <Select>
                        <SelectTrigger id="priority">
                          <SelectValue placeholder="Select priority" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="routine">Routine</SelectItem>
                          <SelectItem value="urgent">Urgent</SelectItem>
                          <SelectItem value="emergency">Emergency</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="notes">Clinical Notes</Label>
                      <Input id="notes" placeholder="Any relevant clinical information" />
                    </div>
                  </div>
                  <DialogFooter>
                    <Button variant="outline" onClick={() => setOpen(false)}>
                      Cancel
                    </Button>
                    <Button onClick={() => setOpen(false)}>Request Test</Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            </div>
          </div>
          <Tabs defaultValue="all" className="w-full">
            <TabsList className="mb-4 w-full sm:w-auto grid grid-cols-2 sm:grid-cols-4 sm:flex">
              <TabsTrigger value="all">All Tests</TabsTrigger>
              <TabsTrigger value="pending">Pending</TabsTrigger>
              <TabsTrigger value="completed">Completed</TabsTrigger>
              <TabsTrigger value="samples">Sample Collection</TabsTrigger>
            </TabsList>
            <TabsContent value="all">
              <Card>
                <CardHeader className="pb-3">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <CardTitle>Laboratory Tests</CardTitle>
                    <div className="relative w-full sm:w-64">
                      <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                      <Input
                        placeholder="Search tests..."
                        className="pl-8"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                      />
                    </div>
                  </div>
                  <CardDescription>Manage and track laboratory tests for patients.</CardDescription>
                </CardHeader>
                <CardContent className="px-0 sm:px-6">
                  <div className="overflow-x-auto">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Test ID</TableHead>
                          <TableHead>Patient</TableHead>
                          <TableHead className="hidden md:table-cell">Test Name</TableHead>
                          <TableHead className="hidden lg:table-cell">Requested By</TableHead>
                          <TableHead className="hidden sm:table-cell">Date</TableHead>
                          <TableHead>Status</TableHead>
                          <TableHead>Actions</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {filteredTests.map((test) => (
                          <TableRow key={test.testId}>
                            <TableCell className="font-medium">#{test.testId}</TableCell>
                            <TableCell>{test.patientName}</TableCell>
                            <TableCell className="hidden md:table-cell">{test.testName}</TableCell>
                            <TableCell className="hidden lg:table-cell">{test.requestedBy}</TableCell>
                            <TableCell className="hidden sm:table-cell">{test.date}</TableCell>
                            <TableCell>
                              <Badge
                                variant="outline"
                                className={`${
                                  test.status === "Completed"
                                    ? "border-green-500 text-green-700 bg-green-50"
                                    : test.status === "In Progress"
                                      ? "border-blue-500 text-blue-700 bg-blue-50"
                                      : test.status === "Pending"
                                        ? "border-yellow-500 text-yellow-700 bg-yellow-50"
                                        : "border-red-500 text-red-700 bg-red-50"
                                }`}
                              >
                                {test.status}
                              </Badge>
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
                                  <DropdownMenuItem>Update Status</DropdownMenuItem>
                                  <DropdownMenuItem>Enter Results</DropdownMenuItem>
                                  <DropdownMenuItem>Print Report</DropdownMenuItem>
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
            <TabsContent value="pending">
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle>Pending Tests</CardTitle>
                  <CardDescription>Tests awaiting sample collection or processing.</CardDescription>
                </CardHeader>
                <CardContent className="px-0 sm:px-6">
                  <div className="overflow-x-auto">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Test ID</TableHead>
                          <TableHead>Patient</TableHead>
                          <TableHead className="hidden md:table-cell">Test Name</TableHead>
                          <TableHead className="hidden lg:table-cell">Requested By</TableHead>
                          <TableHead className="hidden sm:table-cell">Date</TableHead>
                          <TableHead>Priority</TableHead>
                          <TableHead>Actions</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {labTests
                          .filter((test) => test.status === "Pending" || test.status === "Sample Needed")
                          .map((test) => (
                            <TableRow key={test.testId}>
                              <TableCell className="font-medium">#{test.testId}</TableCell>
                              <TableCell>{test.patientName}</TableCell>
                              <TableCell className="hidden md:table-cell">{test.testName}</TableCell>
                              <TableCell className="hidden lg:table-cell">{test.requestedBy}</TableCell>
                              <TableCell className="hidden sm:table-cell">{test.date}</TableCell>
                              <TableCell>
                                <Badge
                                  variant="outline"
                                  className={`${
                                    test.priority === "Routine"
                                      ? "border-green-500 text-green-700 bg-green-50"
                                      : test.priority === "Urgent"
                                        ? "border-yellow-500 text-yellow-700 bg-yellow-50"
                                        : "border-red-500 text-red-700 bg-red-50"
                                  }`}
                                >
                                  {test.priority}
                                </Badge>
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
                                    <DropdownMenuItem>Collect Sample</DropdownMenuItem>
                                    <DropdownMenuItem>Start Processing</DropdownMenuItem>
                                    <DropdownMenuItem>Cancel Test</DropdownMenuItem>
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
            <TabsContent value="completed">
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle>Completed Tests</CardTitle>
                  <CardDescription>Tests with finalized results.</CardDescription>
                </CardHeader>
                <CardContent className="px-0 sm:px-6">
                  <div className="overflow-x-auto">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Test ID</TableHead>
                          <TableHead>Patient</TableHead>
                          <TableHead className="hidden md:table-cell">Test Name</TableHead>
                          <TableHead className="hidden lg:table-cell">Requested By</TableHead>
                          <TableHead className="hidden sm:table-cell">Completed Date</TableHead>
                          <TableHead>Result</TableHead>
                          <TableHead>Actions</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {labTests
                          .filter((test) => test.status === "Completed")
                          .map((test) => (
                            <TableRow key={test.testId}>
                              <TableCell className="font-medium">#{test.testId}</TableCell>
                              <TableCell>{test.patientName}</TableCell>
                              <TableCell className="hidden md:table-cell">{test.testName}</TableCell>
                              <TableCell className="hidden lg:table-cell">{test.requestedBy}</TableCell>
                              <TableCell className="hidden sm:table-cell">{test.completedDate || test.date}</TableCell>
                              <TableCell>
                                <Badge
                                  variant="outline"
                                  className={`${
                                    test.result === "Normal"
                                      ? "border-green-500 text-green-700 bg-green-50"
                                      : test.result === "Abnormal"
                                        ? "border-yellow-500 text-yellow-700 bg-yellow-50"
                                        : test.result === "Critical"
                                          ? "border-red-500 text-red-700 bg-red-50"
                                          : "border-gray-500 text-gray-700 bg-gray-50"
                                  }`}
                                >
                                  {test.result || "N/A"}
                                </Badge>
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
                                    <DropdownMenuItem>
                                      <FileText className="mr-2 h-4 w-4" />
                                      View Report
                                    </DropdownMenuItem>
                                    <DropdownMenuItem>
                                      <Download className="mr-2 h-4 w-4" />
                                      Download PDF
                                    </DropdownMenuItem>
                                    <DropdownMenuItem>Email to Patient</DropdownMenuItem>
                                    <DropdownMenuItem>Email to Doctor</DropdownMenuItem>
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
            <TabsContent value="samples">
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle>Sample Collection</CardTitle>
                  <CardDescription>Track and manage patient samples for laboratory tests.</CardDescription>
                </CardHeader>
                <CardContent className="px-0 sm:px-6">
                  <div className="overflow-x-auto">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Sample ID</TableHead>
                          <TableHead>Patient</TableHead>
                          <TableHead className="hidden md:table-cell">Sample Type</TableHead>
                          <TableHead className="hidden lg:table-cell">Collection Date</TableHead>
                          <TableHead className="hidden sm:table-cell">Collected By</TableHead>
                          <TableHead>Status</TableHead>
                          <TableHead>Actions</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {samples.map((sample) => (
                          <TableRow key={sample.sampleId}>
                            <TableCell className="font-medium">#{sample.sampleId}</TableCell>
                            <TableCell>{sample.patientName}</TableCell>
                            <TableCell className="hidden md:table-cell">
                              <div className="flex items-center">
                                <TestTube className="mr-2 h-4 w-4 text-teal-600" />
                                {sample.sampleType}
                              </div>
                            </TableCell>
                            <TableCell className="hidden lg:table-cell">{sample.collectionDate}</TableCell>
                            <TableCell className="hidden sm:table-cell">{sample.collectedBy}</TableCell>
                            <TableCell>
                              <Badge
                                variant="outline"
                                className={`${
                                  sample.status === "Collected"
                                    ? "border-green-500 text-green-700 bg-green-50"
                                    : sample.status === "In Transit"
                                      ? "border-blue-500 text-blue-700 bg-blue-50"
                                      : sample.status === "Processing"
                                        ? "border-purple-500 text-purple-700 bg-purple-50"
                                        : sample.status === "Awaiting Collection"
                                          ? "border-yellow-500 text-yellow-700 bg-yellow-50"
                                          : "border-red-500 text-red-700 bg-red-50"
                                }`}
                              >
                                {sample.status}
                              </Badge>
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
                                  <DropdownMenuItem>Update Status</DropdownMenuItem>
                                  <DropdownMenuItem>Print Label</DropdownMenuItem>
                                  <DropdownMenuItem>Record Collection</DropdownMenuItem>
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

const labTests = [
  {
    testId: 5001,
    patientName: "Emma Thompson",
    testName: "Complete Blood Count (CBC)",
    requestedBy: "Dr. Sarah Williams",
    date: "May 12, 2025",
    status: "Completed",
    priority: "Routine",
    result: "Normal",
    completedDate: "May 13, 2025",
  },
  {
    testId: 5002,
    patientName: "James Wilson",
    testName: "Lipid Panel",
    requestedBy: "Dr. David Martinez",
    date: "May 12, 2025",
    status: "In Progress",
    priority: "Routine",
  },
  {
    testId: 5003,
    patientName: "Sophia Garcia",
    testName: "Urinalysis",
    requestedBy: "Dr. Jennifer Taylor",
    date: "May 12, 2025",
    status: "Sample Needed",
    priority: "Routine",
  },
  {
    testId: 5004,
    patientName: "Michael Chen",
    testName: "Blood Glucose",
    requestedBy: "Dr. Mark Anderson",
    date: "May 11, 2025",
    status: "Completed",
    priority: "Urgent",
    result: "Abnormal",
    completedDate: "May 11, 2025",
  },
  {
    testId: 5005,
    patientName: "Olivia Davis",
    testName: "Thyroid Function",
    requestedBy: "Dr. Sarah Williams",
    date: "May 11, 2025",
    status: "Pending",
    priority: "Routine",
  },
  {
    testId: 5006,
    patientName: "William Brown",
    testName: "Liver Function",
    requestedBy: "Dr. David Martinez",
    date: "May 10, 2025",
    status: "Completed",
    priority: "Routine",
    result: "Normal",
    completedDate: "May 11, 2025",
  },
  {
    testId: 5007,
    patientName: "Ava Miller",
    testName: "COVID-19 Test",
    requestedBy: "Dr. Jennifer Taylor",
    date: "May 10, 2025",
    status: "Completed",
    priority: "Emergency",
    result: "Negative",
    completedDate: "May 10, 2025",
  },
  {
    testId: 5008,
    patientName: "Robert Johnson",
    testName: "Kidney Function",
    requestedBy: "Dr. Mark Anderson",
    date: "May 9, 2025",
    status: "Completed",
    priority: "Urgent",
    result: "Critical",
    completedDate: "May 10, 2025",
  },
]

const samples = [
  {
    sampleId: 7001,
    patientName: "Emma Thompson",
    sampleType: "Blood",
    collectionDate: "May 12, 2025",
    collectedBy: "Nurse Emily Johnson",
    status: "Collected",
  },
  {
    sampleId: 7002,
    patientName: "James Wilson",
    sampleType: "Blood",
    collectionDate: "May 12, 2025",
    collectedBy: "Nurse Michael Brown",
    status: "In Transit",
  },
  {
    sampleId: 7003,
    patientName: "Sophia Garcia",
    sampleType: "Urine",
    collectionDate: "Pending",
    collectedBy: "Pending",
    status: "Awaiting Collection",
  },
  {
    sampleId: 7004,
    patientName: "Michael Chen",
    sampleType: "Blood",
    collectionDate: "May 11, 2025",
    collectedBy: "Nurse Jessica Lee",
    status: "Processing",
  },
  {
    sampleId: 7005,
    patientName: "Olivia Davis",
    sampleType: "Blood",
    collectionDate: "Pending",
    collectedBy: "Pending",
    status: "Awaiting Collection",
  },
  {
    sampleId: 7006,
    patientName: "William Brown",
    sampleType: "Blood",
    collectionDate: "May 10, 2025",
    collectedBy: "Nurse Emily Johnson",
    status: "Processed",
  },
  {
    sampleId: 7007,
    patientName: "Ava Miller",
    sampleType: "Nasal Swab",
    collectionDate: "May 10, 2025",
    collectedBy: "Nurse Michael Brown",
    status: "Processed",
  },
  {
    sampleId: 7008,
    patientName: "Robert Johnson",
    sampleType: "Blood",
    collectionDate: "May 9, 2025",
    collectedBy: "Nurse Jessica Lee",
    status: "Processed",
  },
]
