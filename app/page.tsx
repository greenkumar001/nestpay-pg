"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Building2, Users, CreditCard, BarChart3, Zap, Shield, ArrowRight, Home } from "lucide-react"

export default function LandingPage() {
  const [isScrolled, setIsScrolled] = useState(false)

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 border-b border-border/40 bg-background/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center">
              <Home className="w-6 h-6 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold text-foreground">NestPay</span>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/auth/login">
              <Button variant="ghost">Login</Button>
            </Link>
            <Link href="/auth/signup">
              <Button className="bg-primary hover:bg-primary/90">Get Started</Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h1 className="text-5xl md:text-6xl font-bold text-foreground leading-tight">
              Manage Your PG{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
                Effortlessly
              </span>
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              NestPay simplifies PG management. Track rent payments, manage tenants, handle support tickets, and get
              real-time analytics—all in one platform.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Link href="/auth/signup?role=owner">
                <Button size="lg" className="bg-primary hover:bg-primary/90 w-full sm:w-auto">
                  I'm a PG Owner <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
              <Link href="/auth/signup?role=tenant">
                <Button size="lg" variant="outline" className="w-full sm:w-auto bg-transparent">
                  I'm a Tenant
                </Button>
              </Link>
            </div>
          </div>
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-secondary/20 rounded-3xl blur-3xl"></div>
            <div className="relative bg-card border border-border rounded-3xl p-8 shadow-xl">
              <div className="space-y-4">
                <div className="h-12 bg-muted rounded-lg"></div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="h-20 bg-muted rounded-lg"></div>
                  <div className="h-20 bg-muted rounded-lg"></div>
                </div>
                <div className="h-32 bg-muted rounded-lg"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-foreground mb-4">Powerful Features for Modern PG Management</h2>
          <p className="text-lg text-muted-foreground">Everything you need to run your PG efficiently</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              icon: Building2,
              title: "Property Management",
              description: "Add and manage multiple properties, rooms, and occupancy details with ease",
            },
            {
              icon: Users,
              title: "Tenant Management",
              description: "Invite tenants, track their details, and manage their stay seamlessly",
            },
            {
              icon: CreditCard,
              title: "Smart Rent Collection",
              description: "Accept payments via UPI, QR codes, and digital wallets with instant confirmation",
            },
            {
              icon: BarChart3,
              title: "Real-time Analytics",
              description: "Track revenue, occupancy rates, and payment trends with detailed dashboards",
            },
            {
              icon: Zap,
              title: "Automated Reminders",
              description: "Send WhatsApp and email reminders for pending rent automatically",
            },
            {
              icon: Shield,
              title: "Support Tickets",
              description: "Manage maintenance requests and tenant issues in one centralized system",
            },
          ].map((feature, idx) => (
            <Card key={idx} className="border border-border hover:border-primary/50 transition-colors">
              <CardHeader>
                <feature.icon className="w-8 h-8 text-primary mb-2" />
                <CardTitle>{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <h2 className="text-4xl font-bold text-foreground mb-16 text-center">How NestPay Works</h2>

        <div className="grid md:grid-cols-4 gap-8">
          {[
            { step: "1", title: "Register", desc: "Sign up as owner or tenant" },
            { step: "2", title: "Setup", desc: "Add properties and invite tenants" },
            { step: "3", title: "Manage", desc: "Track payments and support tickets" },
            { step: "4", title: "Grow", desc: "Scale with analytics and insights" },
          ].map((item, idx) => (
            <div key={idx} className="relative">
              <div className="bg-card border border-border rounded-2xl p-6 text-center">
                <div className="w-12 h-12 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center text-primary-foreground font-bold text-lg mx-auto mb-4">
                  {item.step}
                </div>
                <h3 className="font-semibold text-foreground mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.desc}</p>
              </div>
              {idx < 3 && (
                <div className="hidden md:block absolute top-1/2 -right-4 w-8 h-0.5 bg-gradient-to-r from-primary to-transparent"></div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="bg-gradient-to-r from-primary/10 to-secondary/10 border border-primary/20 rounded-3xl p-12 text-center">
          <h2 className="text-3xl font-bold text-foreground mb-4">Ready to Transform Your PG Management?</h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Join hundreds of PG owners who are already using NestPay to streamline their operations
          </p>
          <Link href="/auth/signup">
            <Button size="lg" className="bg-primary hover:bg-primary/90">
              Start Free Today
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/40 bg-muted/30 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center">
                  <Home className="w-5 h-5 text-primary-foreground" />
                </div>
                <span className="font-bold text-foreground">NestPay</span>
              </div>
              <p className="text-sm text-muted-foreground">Modern PG management platform</p>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-4">Product</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <Link href="/#features" className="hover:text-foreground transition">
                    Features
                  </Link>
                </li>
                <li>
                  <Link href="/#pricing" className="hover:text-foreground transition">
                    Pricing
                  </Link>
                </li>
                <li>
                  <Link href="/#security" className="hover:text-foreground transition">
                    Security
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <Link href="/about" className="hover:text-foreground transition">
                    About
                  </Link>
                </li>
                <li>
                  <Link href="/blog" className="hover:text-foreground transition">
                    Blog
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="hover:text-foreground transition">
                    Contact
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-4">Legal</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <Link href="/privacy" className="hover:text-foreground transition">
                    Privacy
                  </Link>
                </li>
                <li>
                  <Link href="/terms" className="hover:text-foreground transition">
                    Terms
                  </Link>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-border/40 pt-8 text-center text-sm text-muted-foreground">
            <p>&copy; 2025 NestPay. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
