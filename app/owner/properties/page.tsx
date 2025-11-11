"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Building2, MapPin, Edit2, Trash2, Plus } from "lucide-react"

export default function PropertiesPage() {
  const [properties, setProperties] = useState([
    {
      id: 1,
      name: "Downtown PG",
      location: "Bangalore",
      rooms: 8,
      occupancy: 7,
      monthlyRevenue: 28000,
    },
    {
      id: 2,
      name: "Tech Park Residency",
      location: "Bangalore",
      rooms: 12,
      occupancy: 10,
      monthlyRevenue: 40000,
    },
    {
      id: 3,
      name: "Student Haven",
      location: "Bangalore",
      rooms: 6,
      occupancy: 5,
      monthlyRevenue: 20000,
    },
  ])

  const handleEdit = (id: number) => {
    alert(`Edit property ${id}`)
    // TODO: Implement edit modal/page
  }

  const handleDelete = (id: number) => {
    if (confirm("Are you sure you want to delete this property?")) {
      setProperties(properties.filter((p) => p.id !== id))
      alert("Property deleted successfully")
    }
  }

  const handleAddProperty = () => {
    alert("Add property form will open")
    // TODO: Implement add property modal/page
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Properties</h1>
          <p className="text-muted-foreground mt-1">Manage all your PG properties</p>
        </div>
        <Button onClick={handleAddProperty} className="bg-primary hover:bg-primary/90 gap-2">
          <Plus className="w-4 h-4" />
          Add Property
        </Button>
      </div>

      {/* Properties Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {properties.map((property) => (
          <Card key={property.id} className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-3 flex-1">
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                    <Building2 className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <CardTitle className="text-lg">{property.name}</CardTitle>
                    <div className="flex items-center gap-1 text-sm text-muted-foreground mt-1">
                      <MapPin className="w-4 h-4" />
                      {property.location}
                    </div>
                  </div>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Stats */}
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-muted p-3 rounded-lg">
                  <p className="text-xs text-muted-foreground">Total Rooms</p>
                  <p className="text-xl font-bold text-foreground">{property.rooms}</p>
                </div>
                <div className="bg-muted p-3 rounded-lg">
                  <p className="text-xs text-muted-foreground">Occupied</p>
                  <p className="text-xl font-bold text-foreground">
                    {property.occupancy}/{property.rooms}
                  </p>
                </div>
              </div>

              {/* Revenue */}
              <div className="bg-primary/5 p-3 rounded-lg border border-primary/10">
                <p className="text-xs text-muted-foreground">Monthly Revenue</p>
                <p className="text-2xl font-bold text-primary">₹{property.monthlyRevenue.toLocaleString()}</p>
              </div>

              {/* Actions */}
              <div className="flex gap-2 pt-2">
                <Button
                  onClick={() => handleEdit(property.id)}
                  variant="outline"
                  size="sm"
                  className="flex-1 gap-2 bg-transparent"
                >
                  <Edit2 className="w-4 h-4" />
                  Edit
                </Button>
                <Button
                  onClick={() => handleDelete(property.id)}
                  variant="outline"
                  size="sm"
                  className="flex-1 gap-2 text-destructive hover:text-destructive bg-transparent"
                >
                  <Trash2 className="w-4 h-4" />
                  Delete
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
