"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Mail, Phone, Shield, Trash2 } from "lucide-react"

export default function UsersPage() {
  const [users, setUsers] = useState([
    {
      id: 1,
      name: "Amit Sharma",
      email: "amit@example.com",
      phone: "+91 98765 43210",
      role: "Owner",
      properties: 3,
      status: "active",
    },
    {
      id: 2,
      name: "Priya Singh",
      email: "priya@example.com",
      phone: "+91 98765 43211",
      role: "Tenant",
      properties: 1,
      status: "active",
    },
    {
      id: 3,
      name: "Raj Kumar",
      email: "raj@example.com",
      phone: "+91 98765 43212",
      role: "Tenant",
      properties: 1,
      status: "active",
    },
    {
      id: 4,
      name: "Neha Patel",
      email: "neha@example.com",
      phone: "+91 98765 43213",
      role: "Owner",
      properties: 2,
      status: "active",
    },
    {
      id: 5,
      name: "Vikram Singh",
      email: "vikram@example.com",
      phone: "+91 98765 43214",
      role: "Tenant",
      properties: 1,
      status: "inactive",
    },
  ])

  const handleManageUser = (id: number) => {
    alert(`Manage user ${id}`)
    // TODO: Implement user management modal
  }

  const handleDeleteUser = (id: number) => {
    if (confirm("Are you sure you want to delete this user?")) {
      setUsers(users.filter((u) => u.id !== id))
      alert("User deleted successfully")
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">Users</h1>
        <p className="text-muted-foreground mt-1">Manage platform users</p>
      </div>

      {/* Users Table */}
      <Card>
        <CardHeader>
          <CardTitle>All Users</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4 font-semibold text-sm text-muted-foreground">Name</th>
                  <th className="text-left py-3 px-4 font-semibold text-sm text-muted-foreground">Contact</th>
                  <th className="text-left py-3 px-4 font-semibold text-sm text-muted-foreground">Role</th>
                  <th className="text-left py-3 px-4 font-semibold text-sm text-muted-foreground">Properties</th>
                  <th className="text-left py-3 px-4 font-semibold text-sm text-muted-foreground">Status</th>
                  <th className="text-left py-3 px-4 font-semibold text-sm text-muted-foreground">Action</th>
                </tr>
              </thead>
              <tbody>
                {users.map((user) => (
                  <tr key={user.id} className="border-b border-border hover:bg-muted/50 transition-colors">
                    <td className="py-3 px-4">
                      <p className="font-medium text-foreground">{user.name}</p>
                    </td>
                    <td className="py-3 px-4">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Mail className="w-4 h-4" />
                          {user.email}
                        </div>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Phone className="w-4 h-4" />
                          {user.phone}
                        </div>
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <span
                        className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${
                          user.role === "Owner"
                            ? "bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-200"
                            : "bg-purple-100 text-purple-800 dark:bg-purple-950 dark:text-purple-200"
                        }`}
                      >
                        {user.role}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <p className="text-sm font-medium text-foreground">{user.properties}</p>
                    </td>
                    <td className="py-3 px-4">
                      <span
                        className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${
                          user.status === "active"
                            ? "bg-green-100 text-green-800 dark:bg-green-950 dark:text-green-200"
                            : "bg-gray-100 text-gray-800 dark:bg-gray-950 dark:text-gray-200"
                        }`}
                      >
                        {user.status === "active" ? "Active" : "Inactive"}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex gap-2">
                        <Button
                          onClick={() => handleManageUser(user.id)}
                          variant="ghost"
                          size="sm"
                          className="text-primary hover:text-primary"
                        >
                          <Shield className="w-4 h-4" />
                        </Button>
                        <Button
                          onClick={() => handleDeleteUser(user.id)}
                          variant="ghost"
                          size="sm"
                          className="text-destructive hover:text-destructive"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
