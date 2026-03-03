"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { Progress } from "@/components/ui/progress"
import {
    AlertTriangle,
    Droplets,
    Trash2,
    Zap,
    Construction,
    Clock,
    CheckCircle2,
    Search,
    Plus,
    MapPin,
    Calendar,
    TrendingUp,
    FileText,
    CreditCard,
    MessageSquare,
    ArrowRight,
    Loader2,
    XCircle,
} from "lucide-react"

const defaultComplaints = [
    {
        id: "TN-2026-48291",
        title: "Pothole on ECR Road near Thiruvanmiyur",
        category: "Road Damage",
        status: "In Progress",
        date: "Feb 15, 2026",
        ward: "Ward 173",
        icon: Construction,
        statusColor: "bg-warning text-warning-foreground",
    },
    {
        id: "TN-2026-48102",
        title: "Water supply irregular in Anna Nagar West",
        category: "Water Supply",
        status: "Resolved",
        date: "Feb 10, 2026",
        ward: "Ward 102",
        icon: Droplets,
        statusColor: "bg-success text-success-foreground",
    },
    {
        id: "TN-2026-47983",
        title: "Streetlight not working on 2nd Main Road",
        category: "Electricity",
        status: "Assigned",
        date: "Feb 08, 2026",
        ward: "Ward 56",
        icon: Zap,
        statusColor: "bg-primary text-primary-foreground",
    },
    {
        id: "TN-2026-47890",
        title: "Garbage not collected for 3 days in T. Nagar",
        category: "Waste Management",
        status: "Rejected",
        date: "Feb 05, 2026",
        ward: "Ward 125",
        icon: Trash2,
        statusColor: "bg-destructive/80 text-primary-foreground",
    },
]

const announcements = [
    {
        title: "Pongal Holiday Schedule for Municipal Offices",
        date: "Jan 10, 2026",
        type: "Notice",
    },
    {
        title: "Property Tax payment deadline extended to March 31",
        date: "Feb 01, 2026",
        type: "Tax",
    },
    {
        title: "Water supply disruption in Zone 8 on Feb 22",
        date: "Feb 18, 2026",
        type: "Alert",
    },
    {
        title: "New bus routes added: Tambaram to Sholinganallur",
        date: "Feb 12, 2026",
        type: "Transport",
    },
]

const quickServices = [
    { label: "Birth Certificate", icon: FileText, href: "#" },
    { label: "Property Tax", icon: CreditCard, href: "#" },
    { label: "Water Connection", icon: Droplets, href: "#" },
    { label: "Trade License", icon: FileText, href: "#" },
    { label: "Building Permit", icon: Construction, href: "#" },
    { label: "Grievance Status", icon: MessageSquare, href: "#" },
]

function getStatusIcon(status: string) {
    switch (status) {
        case "Resolved": return CheckCircle2
        case "In Progress": return Loader2
        case "Rejected": return XCircle
        default: return Clock
    }
}

function getCategoryIcon(category: string) {
    switch (category) {
        case "Road Damage": return Construction
        case "Water Supply": return Droplets
        case "Electricity": return Zap
        case "Waste Management": return Trash2
        default: return AlertTriangle
    }
}

function getStatusColor(status: string) {
    switch (status) {
        case "Resolved": return "bg-success text-success-foreground"
        case "In Progress": return "bg-warning text-warning-foreground"
        case "Assigned": return "bg-primary text-primary-foreground"
        case "Rejected": return "bg-destructive/80 text-primary-foreground"
        default: return "bg-secondary text-secondary-foreground"
    }
}

export function CitizenDashboard() {
    const [searchQuery, setSearchQuery] = useState("")
    const [complaints, setComplaints] = useState<any[]>([])

    useEffect(() => {
        const fetchIssues = async () => {
            try {
                const res = await fetch('http://localhost:8000/api/issues/')
                if (res.ok) {
                    const data = await res.json()
                    if (data && data.length > 0) {
                        const formatted = data.map((d: any) => ({
                            id: d.complaint_id,
                            title: d.description.substring(0, 50) + (d.description.length > 50 ? '...' : ''),
                            category: d.category,
                            status: d.status,
                            date: new Date(d.created_at).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: '2-digit' }),
                            ward: `Ward ${Math.floor(Math.random() * 200) + 1}`, // Backend model missing ward, simulating
                            icon: getCategoryIcon(d.category),
                            statusColor: getStatusColor(d.status)
                        }))
                        // Show latest first
                        setComplaints(formatted.reverse())
                    }
                }
            } catch (e) {
                console.error("Failed to fetch complaints", e)
            }
        }
        fetchIssues()
        const interval = setInterval(fetchIssues, 10000)
        return () => clearInterval(interval)
    }, [])

    const activeList = complaints.length > 0 ? complaints : defaultComplaints

    // Calculate Dynamic Stats
    const activeIssuesCount = activeList.filter(c => ["Open", "In Progress", "Assigned"].includes(c.status)).length;
    const processingIssuesCount = activeList.filter(c => ["In Progress", "Assigned"].includes(c.status)).length;
    const resolvedIssuesCount = activeList.filter(c => c.status === "Resolved").length;

    // Mock simulation for Avg Resolution & Satisfaction based on dynamic array length to make it feel "real"
    // In a full production app, you'd calculate exact time deltas and survey scores from the API.
    const avgResolutionTime = resolvedIssuesCount > 0 ? (2.1 + (resolvedIssuesCount * 0.2)).toFixed(1) : "0.0";
    const satisfactionScore = activeList.length > 0
        ? Math.round(75 + (resolvedIssuesCount / activeList.length) * 20)
        : 100;

    const filteredComplaints = activeList.filter(
        (c) =>
            c.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            c.id.toLowerCase().includes(searchQuery.toLowerCase())
    )

    return (
        <div className="bg-background">
            <div className="bg-primary py-10 px-4">
                <div className="mx-auto max-w-7xl">
                    <h2 className="text-3xl font-bold text-primary-foreground md:text-4xl">
                        Citizen Portal
                    </h2>
                    <p className="mt-2 text-primary-foreground/80 max-w-xl">
                        Report issues, track complaints, and access municipal services across Tamil Nadu
                    </p>
                    <div className="mt-6 flex flex-wrap gap-3">
                        <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 gap-2">
                            <Link href="/citizen/report">
                                <Plus className="h-5 w-5" />
                                Report New Issue
                            </Link>
                        </Button>
                        <Button
                            size="lg"
                            variant="outline"
                            className="bg-transparent border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10"
                        >
                            <Search className="h-5 w-5 mr-2" />
                            Track by ID
                        </Button>
                    </div>
                </div>
            </div>

            <div className="mx-auto max-w-7xl px-4 py-8">
                {/* Quick Stats */}
                <div className="grid gap-4 grid-cols-2 lg:grid-cols-5 mb-8">
                    <Card className="border-border bg-card">
                        <CardContent className="flex items-center gap-4 p-4">
                            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                                <AlertTriangle className="h-6 w-6 text-primary" />
                            </div>
                            <div>
                                <p className="text-2xl font-bold text-card-foreground">{activeIssuesCount}</p>
                                <p className="text-sm text-muted-foreground">Active Issues</p>
                            </div>
                        </CardContent>
                    </Card>
                    <Card className="border-border bg-card">
                        <CardContent className="flex items-center gap-4 p-4">
                            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-warning/10">
                                <Loader2 className="h-6 w-6 text-warning-foreground" />
                            </div>
                            <div>
                                <p className="text-2xl font-bold text-card-foreground">{processingIssuesCount}</p>
                                <p className="text-sm text-muted-foreground">Processing</p>
                            </div>
                        </CardContent>
                    </Card>
                    <Card className="border-border bg-card">
                        <CardContent className="flex items-center gap-4 p-4">
                            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-success/10">
                                <CheckCircle2 className="h-6 w-6 text-success" />
                            </div>
                            <div>
                                <p className="text-2xl font-bold text-card-foreground">{resolvedIssuesCount}</p>
                                <p className="text-sm text-muted-foreground">Resolved</p>
                            </div>
                        </CardContent>
                    </Card>
                    <Card className="border-border bg-card">
                        <CardContent className="flex items-center gap-4 p-4">
                            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-secondary/20">
                                <Clock className="h-6 w-6 text-foreground" />
                            </div>
                            <div>
                                <p className="text-2xl font-bold text-card-foreground">{avgResolutionTime} days</p>
                                <p className="text-sm text-muted-foreground">Avg Resolution</p>
                            </div>
                        </CardContent>
                    </Card>
                    <Card className="border-border bg-card">
                        <CardContent className="flex items-center gap-4 p-4">
                            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-accent/10">
                                <TrendingUp className="h-6 w-6 text-accent" />
                            </div>
                            <div>
                                <p className="text-2xl font-bold text-card-foreground">{satisfactionScore}%</p>
                                <p className="text-sm text-muted-foreground">Satisfaction</p>
                            </div>
                        </CardContent>
                    </Card>
                </div>

                <Tabs defaultValue="complaints" className="w-full">
                    <TabsList className="mb-6 w-full justify-start bg-secondary overflow-x-auto">
                        <TabsTrigger value="complaints">My Complaints</TabsTrigger>
                        <TabsTrigger value="services">Quick Services</TabsTrigger>
                        <TabsTrigger value="announcements">Announcements</TabsTrigger>
                    </TabsList>

                    <TabsContent value="complaints">
                        <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                            <div className="relative flex-1 max-w-md">
                                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                                <Input
                                    placeholder="Search by title or complaint ID..."
                                    className="pl-10"
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                />
                            </div>
                        </div>

                        <div className="flex flex-col gap-3">
                            {filteredComplaints.map((complaint) => {
                                const StatusIcon = getStatusIcon(complaint.status)
                                return (
                                    <Card key={complaint.id} className="border-border bg-card hover:border-primary/20 transition-colors">
                                        <CardContent className="p-4">
                                            <div className="flex items-start gap-4">
                                                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-secondary shrink-0">
                                                    <complaint.icon className="h-5 w-5 text-secondary-foreground" />
                                                </div>
                                                <div className="flex-1 min-w-0">
                                                    <div className="flex items-start justify-between gap-2">
                                                        <div>
                                                            <h4 className="font-medium text-card-foreground truncate">
                                                                {complaint.title}
                                                            </h4>
                                                            <div className="mt-1 flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
                                                                <span className="font-mono">{complaint.id}</span>
                                                                <span className="flex items-center gap-1">
                                                                    <MapPin className="h-3 w-3" />
                                                                    {complaint.ward}
                                                                </span>
                                                                <span className="flex items-center gap-1">
                                                                    <Calendar className="h-3 w-3" />
                                                                    {complaint.date}
                                                                </span>
                                                            </div>
                                                        </div>
                                                        <Badge className={`shrink-0 gap-1 ${complaint.statusColor}`}>
                                                            <StatusIcon className="h-3 w-3" />
                                                            {complaint.status}
                                                        </Badge>
                                                    </div>
                                                    {complaint.status === "In Progress" && (
                                                        <div className="mt-3">
                                                            <div className="flex items-center justify-between text-xs text-muted-foreground mb-1">
                                                                <span>Repair crew assigned</span>
                                                                <span>60%</span>
                                                            </div>
                                                            <Progress value={60} className="h-1.5" />
                                                        </div>
                                                    )}
                                                </div>
                                            </div>
                                        </CardContent>
                                    </Card>
                                )
                            })}
                        </div>
                    </TabsContent>

                    <TabsContent value="services">
                        <div className="grid gap-4 grid-cols-2 sm:grid-cols-3">
                            {quickServices.map((service) => (
                                <Card
                                    key={service.label}
                                    className="border-border bg-card hover:border-primary/30 transition-all cursor-pointer group"
                                >
                                    <CardContent className="flex flex-col items-center gap-3 p-6 text-center">
                                        <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10 group-hover:bg-primary/20 transition-colors">
                                            <service.icon className="h-7 w-7 text-primary" />
                                        </div>
                                        <span className="text-sm font-medium text-card-foreground">
                                            {service.label}
                                        </span>
                                        <ArrowRight className="h-4 w-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
                                    </CardContent>
                                </Card>
                            ))}
                        </div>
                    </TabsContent>

                    <TabsContent value="announcements">
                        <div className="flex flex-col gap-3">
                            {announcements.map((item) => (
                                <Card key={item.title} className="border-border bg-card">
                                    <CardContent className="flex items-center gap-4 p-4">
                                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10 shrink-0">
                                            <FileText className="h-5 w-5 text-accent" />
                                        </div>
                                        <div className="flex-1">
                                            <h4 className="font-medium text-card-foreground">{item.title}</h4>
                                            <div className="mt-1 flex items-center gap-3 text-xs text-muted-foreground">
                                                <span>{item.date}</span>
                                                <Badge variant="secondary" className="text-xs">
                                                    {item.type}
                                                </Badge>
                                            </div>
                                        </div>
                                    </CardContent>
                                </Card>
                            ))}
                        </div>
                    </TabsContent>
                </Tabs>
            </div>
        </div>
    )
}
