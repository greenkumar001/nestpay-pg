"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { MessageSquare, Plus, Send, AlertCircle, Clock } from "lucide-react"

export default function TenantSupportPage() {
  const [selectedTicket, setSelectedTicket] = useState<number | null>(null)
  const [replyText, setReplyText] = useState("")
  const [showCreateForm, setShowCreateForm] = useState(false)
  const [newTicket, setNewTicket] = useState({ title: "", description: "" })

  const [tickets, setTickets] = useState([
    {
      id: 1,
      title: "Water leakage in my room",
      description: "There's water leaking from the ceiling in my room. Needs urgent attention.",
      status: "open",
      priority: "high",
      createdAt: "2025-11-03",
      messages: [
        { id: 1, sender: "You", text: "Water leaking from ceiling", time: "Nov 3, 2:30 PM" },
        { id: 2, sender: "Owner", text: "Will send maintenance team tomorrow", time: "Nov 3, 3:15 PM" },
      ],
    },
    {
      id: 2,
      title: "AC not working",
      description: "Air conditioning unit is not functioning properly.",
      status: "in-progress",
      priority: "medium",
      createdAt: "2025-11-02",
      messages: [
        { id: 1, sender: "You", text: "AC is not cooling", time: "Nov 2, 10:00 AM" },
        { id: 2, sender: "Owner", text: "Technician will visit today", time: "Nov 2, 11:00 AM" },
      ],
    },
    {
      id: 3,
      title: "WiFi connectivity issue",
      description: "WiFi is not working properly in the common area.",
      status: "resolved",
      priority: "low",
      createdAt: "2025-11-01",
      messages: [
        { id: 1, sender: "You", text: "WiFi down in common area", time: "Nov 1, 5:00 PM" },
        { id: 2, sender: "Owner", text: "Router restarted, should be working now", time: "Nov 1, 5:30 PM" },
      ],
    },
  ])

  const selectedTicketData = tickets.find((t) => t.id === selectedTicket)

  const getStatusColor = (status: string) => {
    switch (status) {
      case "open":
        return "bg-red-100 text-red-800 dark:bg-red-950 dark:text-red-200"
      case "in-progress":
        return "bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-200"
      case "resolved":
        return "bg-green-100 text-green-800 dark:bg-green-950 dark:text-green-200"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getPriorityIcon = (priority: string) => {
    switch (priority) {
      case "high":
        return <AlertCircle className="w-4 h-4 text-red-500" />
      case "medium":
        return <Clock className="w-4 h-4 text-orange-500" />
      default:
        return <MessageSquare className="w-4 h-4 text-blue-500" />
    }
  }

  const handleCreateTicket = () => {
    if (newTicket.title && newTicket.description) {
      const ticket = {
        id: tickets.length + 1,
        title: newTicket.title,
        description: newTicket.description,
        status: "open",
        priority: "medium",
        createdAt: new Date().toISOString().split("T")[0],
        messages: [{ id: 1, sender: "You", text: newTicket.description, time: new Date().toLocaleTimeString() }],
      }
      setTickets([ticket, ...tickets])
      setNewTicket({ title: "", description: "" })
      setShowCreateForm(false)
      setSelectedTicket(ticket.id)
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Support Tickets</h1>
          <p className="text-muted-foreground mt-1">Create and manage maintenance requests</p>
        </div>
        <Button onClick={() => setShowCreateForm(!showCreateForm)} className="bg-primary hover:bg-primary/90 gap-2">
          <Plus className="w-4 h-4" />
          Create Ticket
        </Button>
      </div>

      {/* Create Ticket Form */}
      {showCreateForm && (
        <Card className="border-primary/50 bg-primary/5">
          <CardHeader>
            <CardTitle>Create New Support Ticket</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="text-sm font-medium text-foreground mb-2 block">Title</label>
              <input
                type="text"
                placeholder="Brief description of the issue"
                value={newTicket.title}
                onChange={(e) => setNewTicket({ ...newTicket, title: e.target.value })}
                className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-foreground mb-2 block">Description</label>
              <textarea
                placeholder="Detailed description of the issue"
                value={newTicket.description}
                onChange={(e) => setNewTicket({ ...newTicket, description: e.target.value })}
                rows={4}
                className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
            <div className="flex gap-2">
              <Button onClick={handleCreateTicket} className="bg-primary hover:bg-primary/90">
                Submit Ticket
              </Button>
              <Button variant="outline" onClick={() => setShowCreateForm(false)} className="bg-transparent">
                Cancel
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Main Content Grid */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Tickets List */}
        <div className="lg:col-span-1 space-y-3">
          {tickets.map((ticket) => (
            <Card
              key={ticket.id}
              className={`cursor-pointer transition-all ${
                selectedTicket === ticket.id ? "border-primary bg-primary/5" : "hover:border-primary/50"
              }`}
              onClick={() => setSelectedTicket(ticket.id)}
            >
              <CardContent className="p-4">
                <div className="flex items-start gap-3">
                  <div className="flex-1">
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <h3 className="font-semibold text-foreground text-sm">{ticket.title}</h3>
                      {getPriorityIcon(ticket.priority)}
                    </div>
                    <p className="text-xs text-muted-foreground mb-2">{ticket.createdAt}</p>
                    <span
                      className={`inline-block px-2 py-1 rounded text-xs font-medium ${getStatusColor(ticket.status)}`}
                    >
                      {ticket.status === "open" ? "Open" : ticket.status === "in-progress" ? "In Progress" : "Resolved"}
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Ticket Details */}
        <div className="lg:col-span-2">
          {selectedTicketData ? (
            <Card>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle>{selectedTicketData.title}</CardTitle>
                    <p className="text-sm text-muted-foreground mt-2">{selectedTicketData.description}</p>
                  </div>
                  <span
                    className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(selectedTicketData.status)}`}
                  >
                    {selectedTicketData.status === "open"
                      ? "Open"
                      : selectedTicketData.status === "in-progress"
                        ? "In Progress"
                        : "Resolved"}
                  </span>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Ticket Info */}
                <div className="grid grid-cols-2 gap-4 pb-4 border-b border-border">
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">Priority</p>
                    <p className="font-medium text-foreground capitalize">{selectedTicketData.priority}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">Created</p>
                    <p className="font-medium text-foreground">{selectedTicketData.createdAt}</p>
                  </div>
                </div>

                {/* Messages */}
                <div className="space-y-3 max-h-64 overflow-y-auto">
                  {selectedTicketData.messages.map((msg) => (
                    <div key={msg.id} className={`flex ${msg.sender === "You" ? "justify-end" : "justify-start"}`}>
                      <div
                        className={`max-w-xs px-4 py-2 rounded-lg ${
                          msg.sender === "You" ? "bg-primary text-primary-foreground" : "bg-muted text-foreground"
                        }`}
                      >
                        <p className="text-sm font-medium mb-1">{msg.sender}</p>
                        <p className="text-sm">{msg.text}</p>
                        <p className="text-xs opacity-70 mt-1">{msg.time}</p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Reply Input */}
                <div className="flex gap-2 pt-4 border-t border-border">
                  <input
                    type="text"
                    placeholder="Type your reply..."
                    value={replyText}
                    onChange={(e) => setReplyText(e.target.value)}
                    className="flex-1 px-3 py-2 border border-border rounded-lg bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                  <Button className="bg-primary hover:bg-primary/90 gap-2">
                    <Send className="w-4 h-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ) : (
            <Card>
              <CardContent className="p-12 text-center">
                <MessageSquare className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-50" />
                <p className="text-muted-foreground">Select a ticket to view details</p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}
