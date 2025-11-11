"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Trash2, Copy, CheckCircle2, Clock, Download, Edit2, X } from "lucide-react"

interface Invite {
  id: string
  email: string
  roomNumber: string
  status: "pending" | "accepted" | "expired"
  createdAt: string
  expiresAt: string
  acceptedAt?: string
}

interface Tenant {
  _id: string
  userDetails: {
    name: string
    email: string
    phone: string
  }
  roomNumber: string
  status: "active" | "inactive" | "on-leave"
  checkInDate: string
}

interface Property {
  _id: string
  name: string
  occupiedRooms: number
  totalCapacity: number
}

export default function TenantsPage() {
  const [invites, setInvites] = useState<Invite[]>([])
  const [tenants, setTenants] = useState<Tenant[]>([])
  const [properties, setProperties] = useState<Property[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [showInviteForm, setShowInviteForm] = useState(false)
  const [inviteEmail, setInviteEmail] = useState("")
  const [selectedProperty, setSelectedProperty] = useState("")
  const [roomNumber, setRoomNumber] = useState("")
  const [error, setError] = useState("")
  const [copiedId, setCopiedId] = useState<string | null>(null)
  const [editingTenant, setEditingTenant] = useState<string | null>(null)
  const [editRoomNumber, setEditRoomNumber] = useState("")
  const [editStatus, setEditStatus] = useState("")

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    try {
      const [invitesRes, tenantsRes, propertiesRes] = await Promise.all([
        fetch("/api/auth/invite/list?ownerId=current"),
        fetch("/api/tenants"),
        fetch("/api/properties"),
      ])

      if (invitesRes.ok) {
        const data = await invitesRes.json()
        setInvites(data.invites || [])
      }

      if (tenantsRes.ok) {
        const data = await tenantsRes.json()
        setTenants(data || [])
      }

      if (propertiesRes.ok) {
        const data = await propertiesRes.json()
        setProperties(data || [])
      }
    } catch (err) {
      console.error("[v0] Fetch data error:", err)
    }
  }

  const handleGenerateInvite = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setIsLoading(true)

    try {
      const response = await fetch("/api/auth/invite/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          propertyId: selectedProperty,
          roomNumber,
          email: inviteEmail,
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        setError(data.error || "Failed to generate invite")
        return
      }

      navigator.clipboard.writeText(data.inviteLink)
      setCopiedId(data.inviteId)
      setTimeout(() => setCopiedId(null), 2000)

      setInviteEmail("")
      setRoomNumber("")
      setSelectedProperty("")
      setShowInviteForm(false)
      fetchData()
    } catch (err) {
      setError("An error occurred. Please try again.")
      console.error("[v0] Generate invite error:", err)
    } finally {
      setIsLoading(false)
    }
  }

  const handleEditTenant = async (tenantId: string) => {
    try {
      const response = await fetch(`/api/tenants/${tenantId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          roomNumber: editRoomNumber,
          status: editStatus,
        }),
      })

      if (response.ok) {
        setEditingTenant(null)
        fetchData()
      }
    } catch (err) {
      console.error("[v0] Edit tenant error:", err)
    }
  }

  const handleDeleteInvite = (id: string) => {
    if (confirm("Are you sure you want to delete this invite?")) {
      setInvites(invites.filter((i) => i.id !== id))
    }
  }

  const handleDownloadTenantData = () => {
    window.location.href = "/api/tenants/download/data"
  }

  const handleDownloadPaymentSlips = () => {
    window.location.href = "/api/payments/download/slips"
  }

  const handleDownloadRevenue = () => {
    window.location.href = "/api/owner/download/revenue"
  }

  const totalCapacity = properties.reduce((sum, p) => sum + p.totalCapacity, 0)
  const totalOccupied = properties.reduce((sum, p) => sum + p.occupiedRooms, 0)
  const remainingCapacity = totalCapacity - totalOccupied

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Tenant Management</h1>
          <p className="text-muted-foreground mt-1">Manage tenants and invitations</p>
        </div>
        <Button onClick={() => setShowInviteForm(!showInviteForm)} className="bg-primary hover:bg-primary/90">
          {showInviteForm ? "Cancel" : "Send Invite"}
        </Button>
      </div>

      <div className="grid md:grid-cols-3 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Total Capacity</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalCapacity}</div>
            <p className="text-xs text-muted-foreground">rooms available</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Occupied Rooms</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{totalOccupied}</div>
            <p className="text-xs text-muted-foreground">active tenants</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Remaining Capacity</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-600">{remainingCapacity}</div>
            <p className="text-xs text-muted-foreground">rooms available</p>
          </CardContent>
        </Card>
      </div>

      {/* Download Buttons */}
      <div className="flex gap-2">
        <Button onClick={handleDownloadTenantData} variant="outline" className="gap-2 bg-transparent">
          <Download className="w-4 h-4" />
          Download Tenant Data
        </Button>
        <Button onClick={handleDownloadPaymentSlips} variant="outline" className="gap-2 bg-transparent">
          <Download className="w-4 h-4" />
          Download Payment Slips
        </Button>
        <Button onClick={handleDownloadRevenue} variant="outline" className="gap-2 bg-transparent">
          <Download className="w-4 h-4" />
          Download Revenue Report
        </Button>
      </div>

      {/* Invite Form */}
      {showInviteForm && (
        <Card>
          <CardHeader>
            <CardTitle>Send Tenant Invite</CardTitle>
          </CardHeader>
          <CardContent>
            {error && <div className="mb-4 p-3 bg-destructive/10 text-destructive text-sm rounded-lg">{error}</div>}
            <form onSubmit={handleGenerateInvite} className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">Select Property</label>
                  <select
                    value={selectedProperty}
                    onChange={(e) => setSelectedProperty(e.target.value)}
                    className="w-full px-3 py-2 border border-border rounded-lg bg-background"
                    required
                  >
                    <option value="">Choose property...</option>
                    {properties.map((p) => (
                      <option key={p._id} value={p._id}>
                        {p.name} ({p.occupiedRooms}/{p.totalCapacity})
                      </option>
                    ))}
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">Room Number</label>
                  <Input
                    placeholder="e.g., 101, 102, A1"
                    value={roomNumber}
                    onChange={(e) => setRoomNumber(e.target.value)}
                    required
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">Tenant Email</label>
                <Input
                  type="email"
                  placeholder="tenant@example.com"
                  value={inviteEmail}
                  onChange={(e) => setInviteEmail(e.target.value)}
                  required
                />
              </div>
              <Button type="submit" className="bg-primary hover:bg-primary/90" disabled={isLoading}>
                {isLoading ? "Sending..." : "Send Invite"}
              </Button>
            </form>
          </CardContent>
        </Card>
      )}

      {/* Pending Invites */}
      {invites.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Pending Invitations</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left py-3 px-4 font-semibold text-sm text-muted-foreground">Email</th>
                    <th className="text-left py-3 px-4 font-semibold text-sm text-muted-foreground">Room</th>
                    <th className="text-left py-3 px-4 font-semibold text-sm text-muted-foreground">Status</th>
                    <th className="text-left py-3 px-4 font-semibold text-sm text-muted-foreground">Expires</th>
                    <th className="text-left py-3 px-4 font-semibold text-sm text-muted-foreground">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {invites.map((invite) => (
                    <tr key={invite.id} className="border-b border-border hover:bg-muted/50">
                      <td className="py-3 px-4">
                        <p className="font-medium text-foreground">{invite.email}</p>
                      </td>
                      <td className="py-3 px-4">
                        <p className="text-sm text-foreground">{invite.roomNumber}</p>
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-2">
                          {invite.status === "accepted" && (
                            <>
                              <CheckCircle2 className="w-4 h-4 text-green-600" />
                              <span className="text-sm text-green-600">Accepted</span>
                            </>
                          )}
                          {invite.status === "pending" && (
                            <>
                              <Clock className="w-4 h-4 text-orange-600" />
                              <span className="text-sm text-orange-600">Pending</span>
                            </>
                          )}
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <p className="text-sm text-muted-foreground">
                          {new Date(invite.expiresAt).toLocaleDateString()}
                        </p>
                      </td>
                      <td className="py-3 px-4">
                        {invite.status === "pending" && (
                          <Button
                            onClick={() => {
                              navigator.clipboard.writeText(
                                `${window.location.origin}/auth/accept-invite?token=${invite.id}`,
                              )
                              setCopiedId(invite.id)
                              setTimeout(() => setCopiedId(null), 2000)
                            }}
                            variant="ghost"
                            size="sm"
                            className="text-primary hover:text-primary"
                          >
                            <Copy className="w-4 h-4" />
                          </Button>
                        )}
                        <Button
                          onClick={() => handleDeleteInvite(invite.id)}
                          variant="ghost"
                          size="sm"
                          className="text-destructive hover:text-destructive"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Active Tenants */}
      {tenants.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Active Tenants</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left py-3 px-4 font-semibold text-sm text-muted-foreground">Name</th>
                    <th className="text-left py-3 px-4 font-semibold text-sm text-muted-foreground">Email</th>
                    <th className="text-left py-3 px-4 font-semibold text-sm text-muted-foreground">Room</th>
                    <th className="text-left py-3 px-4 font-semibold text-sm text-muted-foreground">Status</th>
                    <th className="text-left py-3 px-4 font-semibold text-sm text-muted-foreground">Check-in</th>
                    <th className="text-left py-3 px-4 font-semibold text-sm text-muted-foreground">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {tenants.map((tenant) => (
                    <tr key={tenant._id} className="border-b border-border hover:bg-muted/50">
                      <td className="py-3 px-4">
                        <p className="font-medium text-foreground">{tenant.userDetails.name}</p>
                      </td>
                      <td className="py-3 px-4">
                        <p className="text-sm text-muted-foreground">{tenant.userDetails.email}</p>
                      </td>
                      <td className="py-3 px-4">
                        <p className="text-sm font-medium text-foreground">{tenant.roomNumber}</p>
                      </td>
                      <td className="py-3 px-4">
                        <span
                          className={`text-xs px-2 py-1 rounded-full ${
                            tenant.status === "active"
                              ? "bg-green-100 text-green-700"
                              : tenant.status === "on-leave"
                                ? "bg-yellow-100 text-yellow-700"
                                : "bg-red-100 text-red-700"
                          }`}
                        >
                          {tenant.status}
                        </span>
                      </td>
                      <td className="py-3 px-4">
                        <p className="text-sm text-muted-foreground">
                          {new Date(tenant.checkInDate).toLocaleDateString()}
                        </p>
                      </td>
                      <td className="py-3 px-4">
                        {editingTenant === tenant._id ? (
                          <div className="flex gap-2">
                            <Input
                              value={editRoomNumber}
                              onChange={(e) => setEditRoomNumber(e.target.value)}
                              placeholder="Room number"
                              className="w-20"
                            />
                            <select
                              value={editStatus}
                              onChange={(e) => setEditStatus(e.target.value)}
                              className="px-2 py-1 border border-border rounded text-sm"
                            >
                              <option value="active">Active</option>
                              <option value="on-leave">On Leave</option>
                              <option value="inactive">Inactive</option>
                            </select>
                            <Button
                              onClick={() => handleEditTenant(tenant._id)}
                              size="sm"
                              className="bg-primary hover:bg-primary/90"
                            >
                              Save
                            </Button>
                            <Button
                              onClick={() => setEditingTenant(null)}
                              size="sm"
                              variant="ghost"
                              className="text-destructive"
                            >
                              <X className="w-4 h-4" />
                            </Button>
                          </div>
                        ) : (
                          <Button
                            onClick={() => {
                              setEditingTenant(tenant._id)
                              setEditRoomNumber(tenant.roomNumber)
                              setEditStatus(tenant.status)
                            }}
                            variant="ghost"
                            size="sm"
                            className="text-primary hover:text-primary"
                          >
                            <Edit2 className="w-4 h-4" />
                          </Button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
