import AuthLayout from "./auth-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { SimpleLineChart, SimpleBarChart, DonutChart } from "@/components/charts"
import { Activity, Users, Calendar, DollarSign, TrendingUp, AlertCircle } from "lucide-react"
import { Badge } from "@/components/ui/badge"

const stats = [
  {
    title: "Total Patients",
    value: "2,847",
    change: "+12%",
    changeType: "positive" as const,
    icon: Users,
  },
  {
    title: "Today's Appointments",
    value: "47",
    change: "+3%",
    changeType: "positive" as const,
    icon: Calendar,
  },
  {
    title: "Revenue (Month)",
    value: "$89,432",
    change: "+8%",
    changeType: "positive" as const,
    icon: DollarSign,
  },
  {
    title: "Bed Occupancy",
    value: "78%",
    change: "-2%",
    changeType: "negative" as const,
    icon: Activity,
  },
]

const recentActivities = [
  {
    id: 1,
    type: "appointment",
    message: "New appointment scheduled with Dr. Smith",
    time: "5 minutes ago",
    priority: "normal",
  },
  {
    id: 2,
    type: "patient",
    message: "Patient John Doe checked in",
    time: "12 minutes ago",
    priority: "normal",
  },
  {
    id: 3,
    type: "lab",
    message: "Lab results ready for Patient ID: 12345",
    time: "25 minutes ago",
    priority: "high",
  },
  {
    id: 4,
    type: "billing",
    message: "Payment received from Insurance Co.",
    time: "1 hour ago",
    priority: "normal",
  },
  {
    id: 5,
    type: "emergency",
    message: "Emergency patient admitted to ICU",
    time: "2 hours ago",
    priority: "urgent",
  },
]

const alerts = [
  {
    id: 1,
    title: "Low Inventory Alert",
    message: "Paracetamol stock is running low (12 units remaining)",
    type: "warning",
  },
  {
    id: 2,
    title: "Equipment Maintenance",
    message: "MRI Machine #2 scheduled for maintenance tomorrow",
    type: "info",
  },
  {
    id: 3,
    title: "Staff Schedule",
    message: "Dr. Johnson requested schedule change for next week",
    type: "info",
  },
]

const patientData = [
  { month: "Jan", patients: 2400 },
  { month: "Feb", patients: 2210 },
  { month: "Mar", patients: 2290 },
  { month: "Apr", patients: 2000 },
  { month: "May", patients: 2181 },
  { month: "Jun", patients: 2500 },
  { month: "Jul", patients: 2847 },
]

const appointmentData = [
  { day: "Mon", appointments: 45 },
  { day: "Tue", appointments: 52 },
  { day: "Wed", appointments: 38 },
  { day: "Thu", appointments: 61 },
  { day: "Fri", appointments: 47 },
  { day: "Sat", appointments: 28 },
  { day: "Sun", appointments: 15 },
]

const departmentData = [
  { name: "Cardiology", value: 35, color: "#0088FE" },
  { name: "Neurology", value: 25, color: "#00C49F" },
  { name: "Orthopedics", value: 20, color: "#FFBB28" },
  { name: "Pediatrics", value: 15, color: "#FF8042" },
  { name: "Others", value: 5, color: "#8884D8" },
]

export default function DashboardPage() {
  return (
    <AuthLayout>
      <div className="space-y-6 p-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
          <p className="text-muted-foreground">Welcome back! Here's what's happening at your clinic today.</p>
        </div>

        {/* Stats Cards */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => (
            <Card key={stat.title}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
                <stat.icon className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stat.value}</div>
                <p className="text-xs text-muted-foreground">
                  <span className={stat.changeType === "positive" ? "text-green-600" : "text-red-600"}>
                    {stat.change}
                  </span>{" "}
                  from last month
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Charts Row */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          <Card className="col-span-2">
            <CardHeader>
              <CardTitle>Patient Registration Trend</CardTitle>
              <CardDescription>Monthly patient registration over the last 7 months</CardDescription>
            </CardHeader>
            <CardContent>
              <SimpleLineChart data={patientData} />
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Department Distribution</CardTitle>
              <CardDescription>Patient distribution by department</CardDescription>
            </CardHeader>
            <CardContent>
              <DonutChart data={departmentData} />
            </CardContent>
          </Card>
        </div>

        {/* Weekly Appointments */}
        <Card>
          <CardHeader>
            <CardTitle>Weekly Appointments</CardTitle>
            <CardDescription>Appointment bookings for this week</CardDescription>
          </CardHeader>
          <CardContent>
            <SimpleBarChart data={appointmentData} />
          </CardContent>
        </Card>

        {/* Bottom Row */}
        <div className="grid gap-4 md:grid-cols-2">
          {/* Recent Activity */}
          <Card>
            <CardHeader>
              <CardTitle>Recent Activity</CardTitle>
              <CardDescription>Latest updates from your clinic</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentActivities.map((activity) => (
                  <div key={activity.id} className="flex items-start space-x-3">
                    <div className="flex-shrink-0">
                      {activity.priority === "urgent" && <div className="h-2 w-2 rounded-full bg-red-500 mt-2" />}
                      {activity.priority === "high" && <div className="h-2 w-2 rounded-full bg-orange-500 mt-2" />}
                      {activity.priority === "normal" && <div className="h-2 w-2 rounded-full bg-blue-500 mt-2" />}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-gray-900 dark:text-gray-100">{activity.message}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">{activity.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Alerts & Notifications */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertCircle className="h-5 w-5" />
                Alerts & Notifications
              </CardTitle>
              <CardDescription>Important updates requiring attention</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {alerts.map((alert) => (
                  <div key={alert.id} className="rounded-lg border p-3">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <h4 className="text-sm font-medium">{alert.title}</h4>
                        <p className="text-xs text-muted-foreground mt-1">{alert.message}</p>
                      </div>
                      <Badge variant={alert.type === "warning" ? "destructive" : "secondary"} className="ml-2">
                        {alert.type}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Quick Stats */}
        <div className="grid gap-4 md:grid-cols-4">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Available Beds</p>
                  <p className="text-2xl font-bold">23</p>
                </div>
                <TrendingUp className="h-8 w-8 text-green-600" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Staff on Duty</p>
                  <p className="text-2xl font-bold">156</p>
                </div>
                <Users className="h-8 w-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Pending Labs</p>
                  <p className="text-2xl font-bold">12</p>
                </div>
                <Activity className="h-8 w-8 text-orange-600" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Emergency Cases</p>
                  <p className="text-2xl font-bold">3</p>
                </div>
                <AlertCircle className="h-8 w-8 text-red-600" />
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </AuthLayout>
  )
}
