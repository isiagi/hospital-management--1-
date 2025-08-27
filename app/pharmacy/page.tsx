"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { ChevronDown, Download, Plus, Search, Pill, AlertTriangle } from "lucide-react"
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

export default function PharmacyPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [open, setOpen] = useState(false)

  const filteredMedications = medications.filter(
    (medication) =>
      medication.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      medication.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
      medication.manufacturer.toLowerCase().includes(searchTerm.toLowerCase()),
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
                  <BreadcrumbPage>Pharmacy</BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
          </div>
        </header>
        <div className="flex flex-1 flex-col gap-4 p-4 pt-0">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <h1 className="text-2xl font-bold">Pharmacy Management</h1>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" className="hidden sm:flex bg-transparent">
                <Download className="mr-2 h-4 w-4" />
                Export
              </Button>
              <Dialog open={open} onOpenChange={setOpen}>
                <DialogTrigger asChild>
                  <Button size="sm" className="w-full sm:w-auto">
                    <Plus className="mr-2 h-4 w-4" />
                    Add Medication
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Add New Medication</DialogTitle>
                    <DialogDescription>
                      Enter the medication details to add it to the pharmacy inventory.
                    </DialogDescription>
                  </DialogHeader>
                  <div className="grid gap-4 py-4">
                    <div className="grid gap-2">
                      <Label htmlFor="med-name">Medication Name</Label>
                      <Input id="med-name" placeholder="Enter medication name" />
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="grid gap-2">
                        <Label htmlFor="category">Category</Label>
                        <Select>
                          <SelectTrigger id="category">
                            <SelectValue placeholder="Select category" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="antibiotic">Antibiotic</SelectItem>
                            <SelectItem value="painkiller">Painkiller</SelectItem>
                            <SelectItem value="vitamin">Vitamin</SelectItem>
                            <SelectItem value="cardiac">Cardiac</SelectItem>
                            <SelectItem value="diabetes">Diabetes</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="grid gap-2">
                        <Label htmlFor="manufacturer">Manufacturer</Label>
                        <Input id="manufacturer" placeholder="Manufacturer name" />
                      </div>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="grid gap-2">
                        <Label htmlFor="quantity">Quantity</Label>
                        <Input id="quantity" type="number" placeholder="0" />
                      </div>
                      <div className="grid gap-2">
                        <Label htmlFor="price">Price per Unit ($)</Label>
                        <Input id="price" type="number" step="0.01" placeholder="0.00" />
                      </div>
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="expiry">Expiry Date</Label>
                      <Input id="expiry" type="date" />
                    </div>
                  </div>
                  <DialogFooter>
                    <Button variant="outline" onClick={() => setOpen(false)}>
                      Cancel
                    </Button>
                    <Button onClick={() => setOpen(false)}>Add Medication</Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            </div>
          </div>

          <Tabs defaultValue="inventory" className="w-full">
            <TabsList className="mb-4 w-full sm:w-auto grid grid-cols-2 sm:grid-cols-4 sm:flex">
              <TabsTrigger value="inventory">Inventory</TabsTrigger>
              <TabsTrigger value="prescriptions">Prescriptions</TabsTrigger>
              <TabsTrigger value="orders">Orders</TabsTrigger>
              <TabsTrigger value="expired">Expired</TabsTrigger>
            </TabsList>

            <TabsContent value="inventory">
              <Card>
                <CardHeader className="pb-3">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <CardTitle>Medication Inventory</CardTitle>
                    <div className="relative w-full sm:w-64">
                      <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                      <Input
                        placeholder="Search medications..."
                        className="pl-8"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                      />
                    </div>
                  </div>
                  <CardDescription>Manage your pharmacy inventory and stock levels.</CardDescription>
                </CardHeader>
                <CardContent className="px-0 sm:px-6">
                  <div className="overflow-x-auto">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Medication</TableHead>
                          <TableHead className="hidden md:table-cell">Category</TableHead>
                          <TableHead className="hidden lg:table-cell">Manufacturer</TableHead>
                          <TableHead>Stock</TableHead>
                          <TableHead className="hidden sm:table-cell">Price</TableHead>
                          <TableHead className="hidden lg:table-cell">Expiry</TableHead>
                          <TableHead>Actions</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {filteredMedications.map((medication) => (
                          <TableRow key={medication.id}>
                            <TableCell>
                              <div className="flex items-center gap-2">
                                <Pill className="h-4 w-4 text-teal-600" />
                                <span className="font-medium">{medication.name}</span>
                              </div>
                            </TableCell>
                            <TableCell className="hidden md:table-cell">{medication.category}</TableCell>
                            <TableCell className="hidden lg:table-cell">{medication.manufacturer}</TableCell>
                            <TableCell>
                              <div className="flex items-center gap-2">
                                <span>{medication.stock}</span>
                                {medication.stock < 50 && <AlertTriangle className="h-4 w-4 text-amber-500" />}
                              </div>
                            </TableCell>
                            <TableCell className="hidden sm:table-cell">${medication.price}</TableCell>
                            <TableCell className="hidden lg:table-cell">{medication.expiry}</TableCell>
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
                                  <DropdownMenuItem>Update Stock</DropdownMenuItem>
                                  <DropdownMenuItem>Edit Medication</DropdownMenuItem>
                                  <DropdownMenuItem>Generate Report</DropdownMenuItem>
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

            <TabsContent value="prescriptions">
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle>Active Prescriptions</CardTitle>
                  <CardDescription>Manage patient prescriptions and dispensing.</CardDescription>
                </CardHeader>
                <CardContent className="px-0 sm:px-6">
                  <div className="overflow-x-auto">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Prescription ID</TableHead>
                          <TableHead>Patient</TableHead>
                          <TableHead className="hidden md:table-cell">Doctor</TableHead>
                          <TableHead>Medication</TableHead>
                          <TableHead className="hidden sm:table-cell">Status</TableHead>
                          <TableHead>Actions</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {prescriptions.map((prescription) => (
                          <TableRow key={prescription.id}>
                            <TableCell className="font-medium">#{prescription.id}</TableCell>
                            <TableCell>{prescription.patient}</TableCell>
                            <TableCell className="hidden md:table-cell">{prescription.doctor}</TableCell>
                            <TableCell>{prescription.medication}</TableCell>
                            <TableCell className="hidden sm:table-cell">
                              <Badge
                                variant="outline"
                                className={`${
                                  prescription.status === "Ready"
                                    ? "border-green-500 text-green-700 bg-green-50"
                                    : prescription.status === "Dispensed"
                                      ? "border-blue-500 text-blue-700 bg-blue-50"
                                      : "border-yellow-500 text-yellow-700 bg-yellow-50"
                                }`}
                              >
                                {prescription.status}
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
                                  <DropdownMenuItem>View Prescription</DropdownMenuItem>
                                  <DropdownMenuItem>Dispense Medication</DropdownMenuItem>
                                  <DropdownMenuItem>Print Label</DropdownMenuItem>
                                  <DropdownMenuItem>Contact Patient</DropdownMenuItem>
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

            <TabsContent value="orders">
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle>Purchase Orders</CardTitle>
                  <CardDescription>Track medication orders and deliveries.</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="text-center py-8">
                    <Pill className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                    <h3 className="text-lg font-medium mb-2">No active orders</h3>
                    <p className="text-muted-foreground mb-4">Create a new purchase order to restock medications.</p>
                    <Button>Create Order</Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="expired">
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle>Expired Medications</CardTitle>
                  <CardDescription>Medications that have expired or are nearing expiry.</CardDescription>
                </CardHeader>
                <CardContent className="px-0 sm:px-6">
                  <div className="overflow-x-auto">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Medication</TableHead>
                          <TableHead className="hidden md:table-cell">Batch</TableHead>
                          <TableHead>Quantity</TableHead>
                          <TableHead>Expiry Date</TableHead>
                          <TableHead>Status</TableHead>
                          <TableHead>Actions</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {expiredMedications.map((medication) => (
                          <TableRow key={medication.id}>
                            <TableCell className="font-medium">{medication.name}</TableCell>
                            <TableCell className="hidden md:table-cell">{medication.batch}</TableCell>
                            <TableCell>{medication.quantity}</TableCell>
                            <TableCell>{medication.expiry}</TableCell>
                            <TableCell>
                              <Badge
                                variant="outline"
                                className={`${
                                  medication.status === "Expired"
                                    ? "border-red-500 text-red-700 bg-red-50"
                                    : "border-amber-500 text-amber-700 bg-amber-50"
                                }`}
                              >
                                {medication.status}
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
                                  <DropdownMenuItem>Mark for Disposal</DropdownMenuItem>
                                  <DropdownMenuItem>Return to Supplier</DropdownMenuItem>
                                  <DropdownMenuItem>Generate Report</DropdownMenuItem>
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

const medications = [
  {
    id: 1,
    name: "Amoxicillin 500mg",
    category: "Antibiotic",
    manufacturer: "PharmaCorp",
    stock: 150,
    price: 12.5,
    expiry: "Dec 2025",
  },
  {
    id: 2,
    name: "Ibuprofen 200mg",
    category: "Painkiller",
    manufacturer: "MediGen",
    stock: 45,
    price: 8.75,
    expiry: "Mar 2025",
  },
  {
    id: 3,
    name: "Vitamin D3 1000IU",
    category: "Vitamin",
    manufacturer: "HealthPlus",
    stock: 200,
    price: 15.0,
    expiry: "Jun 2026",
  },
  {
    id: 4,
    name: "Metformin 500mg",
    category: "Diabetes",
    manufacturer: "DiabetCare",
    stock: 25,
    price: 22.0,
    expiry: "Sep 2025",
  },
  {
    id: 5,
    name: "Lisinopril 10mg",
    category: "Cardiac",
    manufacturer: "CardioMed",
    stock: 80,
    price: 18.5,
    expiry: "Nov 2025",
  },
]

const prescriptions = [
  {
    id: 1001,
    patient: "Emma Thompson",
    doctor: "Dr. Sarah Williams",
    medication: "Amoxicillin 500mg",
    status: "Ready",
  },
  {
    id: 1002,
    patient: "James Wilson",
    doctor: "Dr. David Martinez",
    medication: "Lisinopril 10mg",
    status: "Pending",
  },
  {
    id: 1003,
    patient: "Sophia Garcia",
    doctor: "Dr. Jennifer Taylor",
    medication: "Vitamin D3 1000IU",
    status: "Dispensed",
  },
  {
    id: 1004,
    patient: "Michael Chen",
    doctor: "Dr. Mark Anderson",
    medication: "Metformin 500mg",
    status: "Ready",
  },
]

const expiredMedications = [
  {
    id: 1,
    name: "Aspirin 325mg",
    batch: "ASP2024001",
    quantity: 30,
    expiry: "Jan 2025",
    status: "Expired",
  },
  {
    id: 2,
    name: "Cough Syrup",
    batch: "CS2024002",
    quantity: 15,
    expiry: "Feb 2025",
    status: "Expiring Soon",
  },
]
