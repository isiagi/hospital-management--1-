"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Badge } from "@/components/ui/badge"

// Demo user accounts with complete information
const demoUsers = {
  "admin@medicare.com": {
    password: "password",
    name: "Dr. Sarah Johnson",
    role: "Admin",
    department: "Administration",
    avatar: "",
  },
  "receptionist@medicare.com": {
    password: "password",
    name: "Emily Davis",
    role: "Receptionist",
    department: "Front Desk",
    avatar: "",
  },
  "doctor@medicare.com": {
    password: "password",
    name: "Dr. Michael Smith",
    role: "Doctor",
    department: "Cardiology",
    avatar: "",
  },
  "lab@medicare.com": {
    password: "password",
    name: "Jennifer Wilson",
    role: "Lab",
    department: "Laboratory",
    avatar: "",
  },
  "pharmacy@medicare.com": {
    password: "password",
    name: "Robert Brown",
    role: "Pharmacy",
    department: "Pharmacy",
    avatar: "",
  },
}

export default function LoginPage() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError("")

    // Simulate API call delay
    await new Promise((resolve) => setTimeout(resolve, 1000))

    const user = demoUsers[email as keyof typeof demoUsers]

    if (user && user.password === password) {
      // Set authentication cookies
      document.cookie = `token=demo-token-${Date.now()}; path=/; max-age=86400`
      document.cookie = `role=${user.role.toLowerCase()}; path=/; max-age=86400`

      // Store complete user information
      const userData = {
        name: user.name,
        email: email,
        role: user.role,
        department: user.department,
        avatar: user.avatar,
      }
      document.cookie = `user=${encodeURIComponent(JSON.stringify(userData))}; path=/; max-age=86400`

      // Role-based redirect
      switch (user.role.toLowerCase()) {
        case "doctor":
          router.push("/doctor-dashboard")
          break
        default:
          router.push("/")
          break
      }
    } else {
      setError("Invalid email or password")
    }

    setIsLoading(false)
  }

  const handleQuickLogin = async (userEmail: string) => {
    setEmail(userEmail)
    setPassword("password")
    setIsLoading(true)
    setError("")

    // Simulate API call delay
    await new Promise((resolve) => setTimeout(resolve, 500))

    const user = demoUsers[userEmail as keyof typeof demoUsers]

    if (user) {
      // Set authentication cookies
      document.cookie = `token=demo-token-${Date.now()}; path=/; max-age=86400`
      document.cookie = `role=${user.role.toLowerCase()}; path=/; max-age=86400`

      // Store complete user information
      const userData = {
        name: user.name,
        email: userEmail,
        role: user.role,
        department: user.department,
        avatar: user.avatar,
      }
      document.cookie = `user=${encodeURIComponent(JSON.stringify(userData))}; path=/; max-age=86400`

      // Role-based redirect
      switch (user.role.toLowerCase()) {
        case "doctor":
          router.push("/doctor-dashboard")
          break
        default:
          router.push("/")
          break
      }
    }

    setIsLoading(false)
  }

  const getRoleColor = (role: string) => {
    switch (role.toLowerCase()) {
      case "admin":
        return "bg-red-100 text-red-800"
      case "doctor":
        return "bg-blue-100 text-blue-800"
      case "receptionist":
        return "bg-green-100 text-green-800"
      case "lab":
        return "bg-purple-100 text-purple-800"
      case "pharmacy":
        return "bg-orange-100 text-orange-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-teal-50 to-blue-50 p-4">
      <div className="w-full max-w-md space-y-6">
        {/* Logo and Header */}
        <div className="text-center space-y-2">
          <div className="flex justify-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-teal-600 text-white font-bold text-lg">
              MC
            </div>
          </div>
          <h1 className="text-2xl font-bold text-gray-900">MediCare Clinic</h1>
          <p className="text-gray-600">Hospital Management System</p>
        </div>

        {/* Login Form */}
        <Card>
          <CardHeader>
            <CardTitle>Sign In</CardTitle>
            <CardDescription>Enter your credentials to access the system</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>
              {error && (
                <Alert variant="destructive">
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}
              <Button type="submit" className="w-full" disabled={isLoading}>
                {isLoading ? "Signing in..." : "Sign In"}
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* Quick Login Options */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Quick Login (Demo)</CardTitle>
            <CardDescription>Click any role below to login instantly</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-2">
              {Object.entries(demoUsers).map(([email, user]) => (
                <Button
                  key={email}
                  variant="outline"
                  className="justify-between h-auto p-3 bg-transparent"
                  onClick={() => handleQuickLogin(email)}
                  disabled={isLoading}
                >
                  <div className="flex items-center gap-3">
                    <div className="text-left">
                      <div className="font-medium">{user.name}</div>
                      <div className="text-xs text-muted-foreground">{email}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge className={getRoleColor(user.role)} variant="secondary">
                      {user.role}
                    </Badge>
                  </div>
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Footer */}
        <div className="text-center text-sm text-gray-500">
          <p>Demo System - All accounts use password: "password"</p>
        </div>
      </div>
    </div>
  )
}
