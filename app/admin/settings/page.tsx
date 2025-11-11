"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Bell, Lock, Globe, Database } from "lucide-react"

export default function SettingsPage() {
  const settings = [
    {
      id: 1,
      title: "Email Notifications",
      description: "Configure email notification settings",
      icon: Bell,
    },
    {
      id: 2,
      title: "Security",
      description: "Manage security and access controls",
      icon: Lock,
    },
    {
      id: 3,
      title: "API Configuration",
      description: "Configure API keys and integrations",
      icon: Globe,
    },
    {
      id: 4,
      title: "Database",
      description: "Database backup and maintenance",
      icon: Database,
    },
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">Settings</h1>
        <p className="text-muted-foreground mt-1">Manage platform settings and configurations</p>
      </div>

      {/* Settings Grid */}
      <div className="grid md:grid-cols-2 gap-6">
        {settings.map((setting) => {
          const Icon = setting.icon
          return (
            <Card key={setting.id} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                      <Icon className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <CardTitle className="text-lg">{setting.title}</CardTitle>
                      <p className="text-sm text-muted-foreground mt-1">{setting.description}</p>
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <Button variant="outline" className="bg-transparent">
                  Configure
                </Button>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* System Information */}
      <Card>
        <CardHeader>
          <CardTitle>System Information</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-muted-foreground mb-1">Platform Version</p>
              <p className="font-medium text-foreground">v1.0.0</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground mb-1">Last Updated</p>
              <p className="font-medium text-foreground">Nov 5, 2025</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground mb-1">Database Size</p>
              <p className="font-medium text-foreground">2.4 GB</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground mb-1">Active Sessions</p>
              <p className="font-medium text-foreground">24</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
