"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { ChevronDown, Download, Plus, Search, FileText, Send } from "lucide-react"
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

export default function InvoicingPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [open, setOpen] = useState(false)

  const filteredInvoices = invoices.filter(
    (invoice) =>
      invoice.patient.toLowerCase().includes(searchTerm.toLowerCase()) ||
      invoice.id.toString().includes(searchTerm) ||
      invoice.amount.toString().includes(searchTerm),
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
                  <BreadcrumbPage>Invoicing</BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
          </div>
        </header>
        <div className="flex flex-1 flex-col gap-4 p-4 pt-0">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <h1 className="text-2xl font-bold">Invoice Management</h1>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" className="hidden sm:flex bg-transparent">
                <Download className="mr-2 h-4 w-4" />
                Export
              </Button>
              <Dialog open={open} onOpenChange={setOpen}>
                <DialogTrigger asChild>
                  <Button size="sm" className="w-full sm:w-auto">
                    <Plus className="mr-2 h-4 w-4" />
                    Create Invoice
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-2xl">
                  <DialogHeader>
                    <DialogTitle>Create New Invoice</DialogTitle>
                    <DialogDescription>Generate a detailed invoice for patient services.</DialogDescription>
                  </DialogHeader>
                  <div className="grid gap-4 py-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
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
                        <Label htmlFor="date">Invoice Date</Label>
                        <Input id="date" type="date" />
                      </div>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="grid gap-2">
                        <Label htmlFor="due-date">Due Date</Label>
                        <Input id="due-date" type="date" />
                      </div>
                      <div className="grid gap-2">
                        <Label htmlFor="payment-terms">Payment Terms</Label>
                        <Select>
                          <SelectTrigger id="payment-terms">
                            <SelectValue placeholder="Select terms" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="net-30">Net 30</SelectItem>
                            <SelectItem value="net-15">Net 15</SelectItem>
                            <SelectItem value="due-on-receipt">Due on Receipt</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    <div className="space-y-4">
                      <Label>Services</Label>
                      <div className="border rounded-lg p-4 space-y-3">
                        <div className="grid grid-cols-12 gap-2 text-sm font-medium">
                          <div className="col-span-5">Description</div>
                          <div className="col-span-2">Quantity</div>
                          <div className="col-span-2">Rate</div>
                          <div className="col-span-2">Amount</div>
                          <div className="col-span-1"></div>
                        </div>
                        <div className="grid grid-cols-12 gap-2">
                          <Input className="col-span-5" placeholder="Service description" />
                          <Input className="col-span-2" type="number" placeholder="1" />
                          <Input className="col-span-2" type="number" placeholder="0.00" />
                          <Input className="col-span-2" placeholder="0.00" disabled />
                          <Button variant="outline" size="sm" className="col-span-1 bg-transparent">
                            +
                          </Button>
                        </div>
                      </div>
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="notes">Notes</Label>
                      <Input id="notes" placeholder="Additional notes or instructions" />
                    </div>
                  </div>
                  <DialogFooter>
                    <Button variant="outline" onClick={() => setOpen(false)}>
                      Cancel
                    </Button>
                    <Button onClick={() => setOpen(false)}>Create Invoice</Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            </div>
          </div>

          <Tabs defaultValue="all" className="w-full">
            <TabsList className="mb-4 w-full sm:w-auto grid grid-cols-2 sm:grid-cols-5 sm:flex">
              <TabsTrigger value="all">All Invoices</TabsTrigger>
              <TabsTrigger value="draft">Draft</TabsTrigger>
              <TabsTrigger value="sent">Sent</TabsTrigger>
              <TabsTrigger value="paid">Paid</TabsTrigger>
              <TabsTrigger value="overdue">Overdue</TabsTrigger>
            </TabsList>

            <TabsContent value="all">
              <Card>
                <CardHeader className="pb-3">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <CardTitle>All Invoices</CardTitle>
                    <div className="relative w-full sm:w-64">
                      <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                      <Input
                        placeholder="Search invoices..."
                        className="pl-8"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                      />
                    </div>
                  </div>
                  <CardDescription>Manage all patient invoices and billing.</CardDescription>
                </CardHeader>
                <CardContent className="px-0 sm:px-6">
                  <div className="overflow-x-auto">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Invoice #</TableHead>
                          <TableHead>Patient</TableHead>
                          <TableHead className="hidden md:table-cell">Date</TableHead>
                          <TableHead className="hidden lg:table-cell">Due Date</TableHead>
                          <TableHead>Amount</TableHead>
                          <TableHead className="hidden sm:table-cell">Status</TableHead>
                          <TableHead>Actions</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {filteredInvoices.map((invoice) => (
                          <TableRow key={invoice.id}>
                            <TableCell className="font-medium">
                              <div className="flex items-center gap-2">
                                <FileText className="h-4 w-4 text-teal-600" />
                                INV-{invoice.id}
                              </div>
                            </TableCell>
                            <TableCell>{invoice.patient}</TableCell>
                            <TableCell className="hidden md:table-cell">{invoice.date}</TableCell>
                            <TableCell className="hidden lg:table-cell">{invoice.dueDate}</TableCell>
                            <TableCell className="font-medium">${invoice.amount.toFixed(2)}</TableCell>
                            <TableCell className="hidden sm:table-cell">
                              <Badge
                                variant="outline"
                                className={`${
                                  invoice.status === "Paid"
                                    ? "border-green-500 text-green-700 bg-green-50"
                                    : invoice.status === "Sent"
                                      ? "border-blue-500 text-blue-700 bg-blue-50"
                                      : invoice.status === "Draft"
                                        ? "border-gray-500 text-gray-700 bg-gray-50"
                                        : "border-red-500 text-red-700 bg-red-50"
                                }`}
                              >
                                {invoice.status}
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
                                    View Invoice
                                  </DropdownMenuItem>
                                  <DropdownMenuItem>
                                    <Send className="mr-2 h-4 w-4" />
                                    Send to Patient
                                  </DropdownMenuItem>
                                  <DropdownMenuItem>
                                    <Download className="mr-2 h-4 w-4" />
                                    Download PDF
                                  </DropdownMenuItem>
                                  <DropdownMenuItem>Edit Invoice</DropdownMenuItem>
                                  <DropdownMenuItem>Mark as Paid</DropdownMenuItem>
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

            <TabsContent value="draft">
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle>Draft Invoices</CardTitle>
                  <CardDescription>Invoices that haven't been sent yet.</CardDescription>
                </CardHeader>
                <CardContent className="px-0 sm:px-6">
                  <div className="overflow-x-auto">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Invoice #</TableHead>
                          <TableHead>Patient</TableHead>
                          <TableHead className="hidden md:table-cell">Created</TableHead>
                          <TableHead>Amount</TableHead>
                          <TableHead>Actions</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {invoices
                          .filter((invoice) => invoice.status === "Draft")
                          .map((invoice) => (
                            <TableRow key={invoice.id}>
                              <TableCell className="font-medium">INV-{invoice.id}</TableCell>
                              <TableCell>{invoice.patient}</TableCell>
                              <TableCell className="hidden md:table-cell">{invoice.date}</TableCell>
                              <TableCell className="font-medium">${invoice.amount.toFixed(2)}</TableCell>
                              <TableCell>
                                <div className="flex items-center gap-2">
                                  <Button size="sm" variant="outline">
                                    <Send className="mr-2 h-4 w-4" />
                                    Send
                                  </Button>
                                  <DropdownMenu>
                                    <DropdownMenuTrigger asChild>
                                      <Button variant="ghost" size="sm">
                                        <ChevronDown className="h-4 w-4" />
                                      </Button>
                                    </DropdownMenuTrigger>
                                    <DropdownMenuContent align="end">
                                      <DropdownMenuItem>Edit Invoice</DropdownMenuItem>
                                      <DropdownMenuItem>Preview</DropdownMenuItem>
                                      <DropdownMenuItem>Delete Draft</DropdownMenuItem>
                                    </DropdownMenuContent>
                                  </DropdownMenu>
                                </div>
                              </TableCell>
                            </TableRow>
                          ))}
                      </TableBody>
                    </Table>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="sent">
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle>Sent Invoices</CardTitle>
                  <CardDescription>Invoices sent to patients awaiting payment.</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="text-center py-8">
                    <Send className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                    <h3 className="text-lg font-medium mb-2">No sent invoices</h3>
                    <p className="text-muted-foreground mb-4">Invoices you send will appear here.</p>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="paid">
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle>Paid Invoices</CardTitle>
                  <CardDescription>Successfully paid invoices.</CardDescription>
                </CardHeader>
                <CardContent className="px-0 sm:px-6">
                  <div className="overflow-x-auto">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Invoice #</TableHead>
                          <TableHead>Patient</TableHead>
                          <TableHead className="hidden md:table-cell">Paid Date</TableHead>
                          <TableHead>Amount</TableHead>
                          <TableHead>Actions</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {invoices
                          .filter((invoice) => invoice.status === "Paid")
                          .map((invoice) => (
                            <TableRow key={invoice.id}>
                              <TableCell className="font-medium">INV-{invoice.id}</TableCell>
                              <TableCell>{invoice.patient}</TableCell>
                              <TableCell className="hidden md:table-cell">{invoice.paidDate}</TableCell>
                              <TableCell className="font-medium text-green-600">${invoice.amount.toFixed(2)}</TableCell>
                              <TableCell>
                                <DropdownMenu>
                                  <DropdownMenuTrigger asChild>
                                    <Button variant="ghost" size="sm">
                                      <span className="sr-only sm:not-sr-only sm:mr-2">Actions</span>
                                      <ChevronDown className="h-4 w-4" />
                                    </Button>
                                  </DropdownMenuTrigger>
                                  <DropdownMenuContent align="end">
                                    <DropdownMenuItem>View Invoice</DropdownMenuItem>
                                    <DropdownMenuItem>Download Receipt</DropdownMenuItem>
                                    <DropdownMenuItem>Email Receipt</DropdownMenuItem>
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

            <TabsContent value="overdue">
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle>Overdue Invoices</CardTitle>
                  <CardDescription>Invoices past their due date requiring follow-up.</CardDescription>
                </CardHeader>
                <CardContent className="px-0 sm:px-6">
                  <div className="overflow-x-auto">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Invoice #</TableHead>
                          <TableHead>Patient</TableHead>
                          <TableHead className="hidden md:table-cell">Due Date</TableHead>
                          <TableHead>Amount</TableHead>
                          <TableHead>Days Overdue</TableHead>
                          <TableHead>Actions</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {invoices
                          .filter((invoice) => invoice.status === "Overdue")
                          .map((invoice) => (
                            <TableRow key={invoice.id}>
                              <TableCell className="font-medium">INV-{invoice.id}</TableCell>
                              <TableCell>{invoice.patient}</TableCell>
                              <TableCell className="hidden md:table-cell">{invoice.dueDate}</TableCell>
                              <TableCell className="font-medium text-red-600">${invoice.amount.toFixed(2)}</TableCell>
                              <TableCell>
                                <Badge variant="outline" className="border-red-500 text-red-700 bg-red-50">
                                  {invoice.daysOverdue} days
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
                                    <DropdownMenuItem>Send Reminder</DropdownMenuItem>
                                    <DropdownMenuItem>Call Patient</DropdownMenuItem>
                                    <DropdownMenuItem>Setup Payment Plan</DropdownMenuItem>
                                    <DropdownMenuItem>Mark as Paid</DropdownMenuItem>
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

const invoices = [
  {
    id: 5001,
    patient: "Emma Thompson",
    date: "May 10, 2025",
    dueDate: "May 25, 2025",
    amount: 150.0,
    status: "Paid",
    paidDate: "May 10, 2025",
  },
  {
    id: 5002,
    patient: "James Wilson",
    date: "May 11, 2025",
    dueDate: "May 26, 2025",
    amount: 75.5,
    status: "Draft",
  },
  {
    id: 5003,
    patient: "Sophia Garcia",
    date: "May 11, 2025",
    dueDate: "May 26, 2025",
    amount: 320.75,
    status: "Sent",
  },
  {
    id: 5004,
    patient: "Michael Chen",
    date: "May 9, 2025",
    dueDate: "May 24, 2025",
    amount: 95.0,
    status: "Paid",
    paidDate: "May 9, 2025",
  },
  {
    id: 5005,
    patient: "Olivia Davis",
    date: "May 8, 2025",
    dueDate: "May 23, 2025",
    amount: 210.25,
    status: "Overdue",
    daysOverdue: 5,
  },
  {
    id: 5006,
    patient: "William Brown",
    date: "May 7, 2025",
    dueDate: "May 22, 2025",
    amount: 180.0,
    status: "Paid",
    paidDate: "May 7, 2025",
  },
  {
    id: 5007,
    patient: "Ava Miller",
    date: "May 6, 2025",
    dueDate: "May 21, 2025",
    amount: 250.5,
    status: "Overdue",
    daysOverdue: 7,
  },
  {
    id: 5008,
    patient: "Robert Johnson",
    date: "May 5, 2025",
    dueDate: "May 20, 2025",
    amount: 125.75,
    status: "Paid",
    paidDate: "May 5, 2025",
  },
]
