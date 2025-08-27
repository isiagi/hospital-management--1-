"use client"

import type * as React from "react"
import { usePathname, useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import {
  Activity,
  BarChart3,
  Calendar,
  CreditCard,
  DollarSign,
  FileText,
  Home,
  LogOut,
  Pill,
  Receipt,
  TestTube,
  User,
  Users,
} from "lucide-react"

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
} from "@/components/ui/sidebar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  const pathname = usePathname()
  const router = useRouter()
  const [userRole, setUserRole] = useState("")
  const [userName, setUserName] = useState("")

  useEffect(() => {
    // Get user info from cookies
    const cookies = document.cookie.split(";")
    const roleCookie = cookies.find((c) => c.trim().startsWith("user_role="))
    const nameCookie = cookies.find((c) => c.trim().startsWith("user_name="))

    if (roleCookie) {
      setUserRole(roleCookie.split("=")[1])
    }
    if (nameCookie) {
      setUserName(decodeURIComponent(nameCookie.split("=")[1]))
    }
  }, [])

  const handleLogout = () => {
    // Clear the auth token cookie
    document.cookie = "auth_token=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT"
    document.cookie = "user_role=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT"
    document.cookie = "user_name=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT"
    document.cookie = "user_id=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT"
    // Redirect to login page
    router.push("/login")
  }

  // Define navigation items based on user role
  const getNavigationItems = () => {
    const baseItems = []

    switch (userRole) {
      case "admin":
        return [
          { title: "Dashboard", url: "/", icon: Home },
          { title: "Patients", url: "/patients", icon: Users },
          { title: "Appointments", url: "/appointments", icon: Calendar },
          { title: "Staff", url: "/staff", icon: User },
          { title: "Laboratory", url: "/lab", icon: TestTube },
          { title: "Pharmacy", url: "/pharmacy", icon: Pill },
          { title: "Billing", url: "/billing", icon: CreditCard },
          { title: "Invoicing", url: "/invoicing", icon: Receipt },
          { title: "Accounts", url: "/accounts", icon: DollarSign },
          { title: "Reports", url: "/reports", icon: BarChart3 },
        ]
      case "receptionist":
        return [
          { title: "Dashboard", url: "/", icon: Home },
          { title: "Patients", url: "/patients", icon: Users },
          { title: "Appointments", url: "/appointments", icon: Calendar },
          { title: "Billing", url: "/billing", icon: CreditCard },
        ]
      case "doctor":
        return [
          { title: "My Dashboard", url: "/doctor-dashboard", icon: Home },
          { title: "My Appointments", url: "/appointments", icon: Calendar },
          { title: "Patients", url: "/patients", icon: Users },
          { title: "Laboratory", url: "/lab", icon: TestTube },
        ]
      case "lab":
        return [
          { title: "Dashboard", url: "/", icon: Home },
          { title: "Laboratory", url: "/lab", icon: TestTube },
          { title: "Patients", url: "/patients", icon: Users },
        ]
      case "pharmacy":
        return [
          { title: "Dashboard", url: "/", icon: Home },
          { title: "Pharmacy", url: "/pharmacy", icon: Pill },
          { title: "Patients", url: "/patients", icon: Users },
        ]
      default:
        return [{ title: "Dashboard", url: "/", icon: Home }]
    }
  }

  const navigationItems = getNavigationItems()

  return (
    <Sidebar collapsible="icon" {...props}>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg" asChild>
              <div className="flex items-center gap-2 font-semibold">
                <Activity className="h-6 w-6 text-teal-600" />
                <span>MediCare Clinic</span>
              </div>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Navigation</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {navigationItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild isActive={pathname === item.url}>
                    <a href={item.url}>
                      <item.icon />
                      <span>{item.title}</span>
                    </a>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <SidebarMenuButton
                  size="lg"
                  className="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground"
                >
                  <div className="flex aspect-square size-8 items-center justify-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground">
                    <User className="size-4" />
                  </div>
                  <div className="grid flex-1 text-left text-sm leading-tight">
                    <span className="truncate font-semibold">{userName || "User"}</span>
                    <span className="truncate text-xs capitalize">{userRole}</span>
                  </div>
                </SidebarMenuButton>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                className="w-[--radix-dropdown-menu-trigger-width] min-w-56 rounded-lg"
                side="bottom"
                align="end"
                sideOffset={4}
              >
                <DropdownMenuLabel className="p-0 font-normal">
                  <div className="flex items-center gap-2 px-1 py-1.5 text-left text-sm">
                    <div className="flex aspect-square size-8 items-center justify-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground">
                      <User className="size-4" />
                    </div>
                    <div className="grid flex-1 text-left text-sm leading-tight">
                      <span className="truncate font-semibold">{userName || "User"}</span>
                      <span className="truncate text-xs capitalize">{userRole}</span>
                    </div>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem>
                  <User className="mr-2 h-4 w-4" />
                  Profile
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <FileText className="mr-2 h-4 w-4" />
                  Settings
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem className="text-red-500 focus:text-red-500" onClick={handleLogout}>
                  <LogOut className="mr-2 h-4 w-4" />
                  Logout
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  )
}
