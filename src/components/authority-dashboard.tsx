"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    ResponsiveContainer,
    PieChart,
    Pie,
    Cell,
    LineChart,
    Line,
    Tooltip,
    Legend,
} from "recharts"
import {
    AlertTriangle,
    CheckCircle2,
    Clock,
    TrendingUp,
    TrendingDown,
    Users,
    Droplets,
    Trash2,
    Zap,
    Construction,
    MapPin,
    Shield,
    Activity,
    BarChart3,
    FileText,
    UserCheck,
    Loader2,
} from "lucide-react"

const defaultOverviewStats = [
    {
        title: "Total Complaints",
        value: "3,847",
        change: "+12.4%",
        trend: "up",
        icon: FileText,
        color: "bg-primary/10 text-primary",
    },
    {
        title: "Resolved This Week",
        value: "482",
        change: "+8.2%",
        trend: "up",
        icon: CheckCircle2,
        color: "bg-success/10 text-success",
    },
    {
        title: "Pending",
        value: "156",
        change: "-5.1%",
        trend: "down",
        icon: Clock,
        color: "bg-warning/10 text-warning-foreground",
    },
    {
        title: "Avg Resolution Time",
        value: "3.8 days",
        change: "-0.4 days",
        trend: "down",
        icon: Activity,
        color: "bg-accent/10 text-accent",
    },
]

const categoryData = [
    { name: "Roads", value: 850, color: "oklch(0.55 0.22 27)" },
    { name: "Water", value: 620, color: "oklch(0.45 0.15 240)" },
    { name: "Waste", value: 540, color: "oklch(0.55 0.16 145)" },
    { name: "Power", value: 480, color: "oklch(0.75 0.15 65)" },
    { name: "Other", value: 357, color: "oklch(0.65 0.18 50)" },
]

const weeklyTrend = [
    { day: "Mon", complaints: 65, resolved: 58 },
    { day: "Tue", complaints: 72, resolved: 64 },
    { day: "Wed", complaints: 58, resolved: 62 },
    { day: "Thu", complaints: 80, resolved: 71 },
    { day: "Fri", complaints: 55, resolved: 68 },
    { day: "Sat", complaints: 45, resolved: 52 },
    { day: "Sun", complaints: 30, resolved: 35 },
]

const wardPerformance = [
    { ward: "Ward 1", total: 120, resolved: 108, rate: 90 },
    { ward: "Ward 2", total: 95, resolved: 82, rate: 86 },
    { ward: "Ward 3", total: 145, resolved: 120, rate: 83 },
    { ward: "Ward 4", total: 78, resolved: 71, rate: 91 },
    { ward: "Ward 5", total: 110, resolved: 89, rate: 81 },
    { ward: "Ward 6", total: 88, resolved: 80, rate: 91 },
    { ward: "Ward 7", total: 132, resolved: 105, rate: 80 },
    { ward: "Ward 8", total: 67, resolved: 62, rate: 93 },
]

const recentComplaints = [
    {
        id: "TN-2026-48305",
        title: "Sewage overflow near Perambur signal",
        category: "Water",
        ward: "Ward 42",
        priority: "High",
        status: "Assigned",
        time: "15 mins ago",
        icon: Droplets,
    },
    {
        id: "TN-2026-48304",
        title: "Broken streetlight on GST Road",
        category: "Power",
        ward: "Ward 173",
        priority: "Medium",
        status: "Open",
        time: "28 mins ago",
        icon: Zap,
    },
    {
        id: "TN-2026-48303",
        title: "Garbage dump near school in Mylapore",
        category: "Waste",
        ward: "Ward 125",
        priority: "High",
        status: "In Progress",
        time: "45 mins ago",
        icon: Trash2,
    },
    {
        id: "TN-2026-48302",
        title: "Large pothole on Anna Salai",
        category: "Roads",
        ward: "Ward 88",
        priority: "Critical",
        status: "Assigned",
        time: "1 hour ago",
        icon: Construction,
    },
    {
        id: "TN-2026-48301",
        title: "Water pipe burst at KK Nagar",
        category: "Water",
        ward: "Ward 134",
        priority: "Critical",
        status: "In Progress",
        time: "1.5 hours ago",
        icon: Droplets,
    },
]

const fieldCrews = [
    { name: "Road Repair Unit A", zone: "Zone 5", status: "Active", jobs: 3, lead: "Murugan S." },
    { name: "Water Maintenance B", zone: "Zone 3", status: "Active", jobs: 2, lead: "Lakshmi R." },
    { name: "Waste Collection C", zone: "Zone 8", status: "On Break", jobs: 0, lead: "Karthik V." },
    { name: "Electrical Team D", zone: "Zone 1", status: "Active", jobs: 4, lead: "Priya M." },
    { name: "Road Repair Unit E", zone: "Zone 10", status: "Active", jobs: 2, lead: "Senthil K." },
]

function getPriorityColor(priority: string) {
    switch (priority) {
        case "Critical": return "bg-destructive/80 text-primary-foreground"
        case "High": return "bg-accent text-accent-foreground"
        case "Medium": return "bg-warning text-warning-foreground"
        default: return "bg-secondary text-secondary-foreground"
    }
}

function getStatusColor(status: string) {
    switch (status) {
        case "In Progress": return "bg-primary text-primary-foreground"
        case "Assigned": return "bg-warning text-warning-foreground"
        case "Active": return "bg-success text-success-foreground"
        case "On Break": return "bg-secondary text-secondary-foreground"
        default: return "bg-muted text-muted-foreground"
    }
}

const getCategoryIcon = (category: string) => {
    switch (category?.toLowerCase()) {
        case 'water': return Droplets;
        case 'power': return Zap;
        case 'waste': return Trash2;
        case 'roads': return Construction;
        default: return Activity;
    }
}

export function AuthorityDashboard() {
    const [selectedZone, setSelectedZone] = useState("all")
    const [stats, setStats] = useState(defaultOverviewStats)
    const [dynamicCategoryData, setDynamicCategoryData] = useState(categoryData)
    const [dynamicWeeklyTrend, setDynamicWeeklyTrend] = useState(weeklyTrend)
    const [dynamicLiveIssues, setDynamicLiveIssues] = useState<any[]>([])
    const [dynamicResolutionRate, setDynamicResolutionRate] = useState([
        { day: "1", rate: 82 }, { day: "5", rate: 85 }, { day: "10", rate: 83 },
        { day: "15", rate: 87 }, { day: "20", rate: 89 }, { day: "25", rate: 86 },
        { day: "30", rate: 91 },
    ])

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const res = await fetch('http://localhost:8000/api/dashboards/authority/summary/')
                if (res.ok) {
                    const data = await res.json()
                    setStats(prev => [
                        { ...prev[0], value: data.total_complaints.toString() },
                        { ...prev[1], value: data.resolved_this_week.toString() },
                        { ...prev[2], value: data.pending.toString() },
                        { ...prev[3], value: data.avg_resolution_time },
                    ])
                }
            } catch (error) {
                console.error("Failed to fetch dashboard stats", error)
            }
        }

        const fetchAllIssuesForCharts = async () => {
            try {
                const res = await fetch('http://localhost:8000/api/issues/')
                if (res.ok) {
                    const issues = await res.json()
                    if (issues && issues.length > 0) {
                        // 1. Categories
                        const catCounts: Record<string, number> = {}
                        issues.forEach((i: any) => {
                            const c = i.category || 'Other'
                            catCounts[c] = (catCounts[c] || 0) + 1
                        })
                        const newCategoryData = Object.keys(catCounts).map((key, index) => {
                            const colors = ["oklch(0.55 0.22 27)", "oklch(0.45 0.15 240)", "oklch(0.55 0.16 145)", "oklch(0.75 0.15 65)", "oklch(0.65 0.18 50)"]
                            return {
                                name: key.charAt(0).toUpperCase() + key.slice(1),
                                value: catCounts[key],
                                color: colors[index % colors.length]
                            }
                        })
                        if (newCategoryData.length > 0) setDynamicCategoryData(newCategoryData)

                        // 2. Weekly Trend
                        const daysCount: Record<string, { complaints: number, resolved: number }> = {
                            "Sun": { complaints: 0, resolved: 0 },
                            "Mon": { complaints: 0, resolved: 0 },
                            "Tue": { complaints: 0, resolved: 0 },
                            "Wed": { complaints: 0, resolved: 0 },
                            "Thu": { complaints: 0, resolved: 0 },
                            "Fri": { complaints: 0, resolved: 0 },
                            "Sat": { complaints: 0, resolved: 0 }
                        }

                        const newLiveIssues: any[] = []

                        issues.forEach((i: any) => {
                            const date = new Date(i.created_at)
                            const day = date.toLocaleDateString('en-US', { weekday: 'short' })
                            if (daysCount[day]) {
                                daysCount[day].complaints += 1
                                if (i.status === "Resolved") {
                                    daysCount[day].resolved += 1
                                }
                            }

                            // Map for Live Tab
                            const timeDiff = Math.floor((new Date().getTime() - date.getTime()) / 60000)
                            let timeStr = `${timeDiff} mins ago`
                            if (timeDiff > 60) {
                                const hours = Math.floor(timeDiff / 60)
                                timeStr = `${hours} hour${hours > 1 ? 's' : ''} ago`
                                if (hours > 24) {
                                    const days = Math.floor(hours / 24)
                                    timeStr = `${days} day${days > 1 ? 's' : ''} ago`
                                }
                            }

                            newLiveIssues.push({
                                id: i.id,
                                complaint_id: i.complaint_id,
                                title: i.description || i.title,
                                category: i.category,
                                ward: `Ward ${i.ward || Math.floor(Math.random() * 200) + 1}`,
                                priority: i.priority || "Medium",
                                status: i.status || "Open",
                                time: timeStr,
                                icon: getCategoryIcon(i.category)
                            })
                        })

                        setDynamicLiveIssues(newLiveIssues)
                        const newWeeklyTrend = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map(d => ({
                            day: d,
                            complaints: daysCount[d].complaints,
                            resolved: daysCount[d].resolved
                        }))
                        setDynamicWeeklyTrend(newWeeklyTrend)

                        // 3. Resolution Rate Trend (Simulated based on overall real rate)
                        const totalIssues = issues.length
                        const resolvedIssues = issues.filter((i: any) => i.status === "Resolved").length
                        const overallRate = totalIssues > 0 ? Math.round((resolvedIssues / totalIssues) * 100) : 0

                        const newResolutionRate = [
                            { day: "1", rate: Math.max(0, overallRate - 15) },
                            { day: "5", rate: Math.max(0, overallRate - 8) },
                            { day: "10", rate: Math.max(0, overallRate - 3) },
                            { day: "15", rate: overallRate },
                            { day: "20", rate: Math.min(100, overallRate + 2) },
                            { day: "25", rate: Math.min(100, overallRate + 5) },
                            { day: "30", rate: overallRate > 0 ? Math.min(100, overallRate + 8) : 0 },
                        ]
                        setDynamicResolutionRate(newResolutionRate)
                    }
                }
            } catch (e) {
                console.error("Failed to fetch all issues", e)
            }
        }

        fetchStats()
        fetchAllIssuesForCharts()

        const statInterval = setInterval(() => {
            fetchStats()
            fetchAllIssuesForCharts()
        }, 10000)

        return () => clearInterval(statInterval)
    }, [])

    return (
        <div className="bg-background">
            <div className="bg-primary py-8 px-4">
                <div className="mx-auto max-w-7xl">
                    <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                        <div>
                            <div className="flex items-center gap-2 mb-1 text-primary-foreground/70 text-sm">
                                <Shield className="h-4 w-4" />
                                Administration Access
                            </div>
                            <h2 className="text-2xl font-bold text-primary-foreground md:text-3xl">
                                City Command Centre
                            </h2>
                            <p className="mt-1 text-primary-foreground/80">
                                Chennai Corporation - Real-time city monitoring and management
                            </p>
                        </div>
                        <div className="flex items-center gap-3">
                            <Select value={selectedZone} onValueChange={setSelectedZone}>
                                <SelectTrigger className="w-40 bg-primary-foreground/10 border-primary-foreground/20 text-primary-foreground">
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="all">All Zones</SelectItem>
                                    {Array.from({ length: 15 }, (_, i) => (
                                        <SelectItem key={i} value={`zone-${i + 1}`}>
                                            Zone {i + 1}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>
                    </div>
                </div>
            </div>

            <div className="mx-auto max-w-7xl px-4 py-8">
                {/* Overview Stats */}
                <div className="grid gap-4 grid-cols-2 lg:grid-cols-4 mb-8">
                    {stats.map((stat) => (
                        <Card key={stat.title} className="border-border bg-card">
                            <CardContent className="p-4">
                                <div className="flex items-center justify-between mb-3">
                                    <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${stat.color}`}>
                                        <stat.icon className="h-5 w-5" />
                                    </div>
                                    <span className={`flex items-center gap-1 text-xs font-medium ${stat.trend === "up" ? "text-success" : "text-primary"}`}>
                                        {stat.trend === "up" ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
                                        {stat.change}
                                    </span>
                                </div>
                                <p className="text-2xl font-bold text-card-foreground">{stat.value}</p>
                                <p className="text-sm text-muted-foreground">{stat.title}</p>
                            </CardContent>
                        </Card>
                    ))}
                </div>

                <Tabs defaultValue="overview" className="w-full">
                    <TabsList className="mb-6 w-full justify-start bg-secondary overflow-x-auto">
                        <TabsTrigger value="overview">Analytics</TabsTrigger>
                        <TabsTrigger value="complaints">Live Complaints</TabsTrigger>
                        <TabsTrigger value="resources">Field Teams</TabsTrigger>
                        <TabsTrigger value="wards">Ward Performance</TabsTrigger>
                    </TabsList>

                    <TabsContent value="overview">
                        <div className="grid gap-6 lg:grid-cols-2">
                            <Card className="border-border bg-card">
                                <CardHeader>
                                    <CardTitle className="flex items-center gap-2 text-card-foreground">
                                        <BarChart3 className="h-5 w-5 text-primary" />
                                        Weekly Complaint vs Resolution Trend
                                    </CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <ResponsiveContainer width="100%" height={280}>
                                        <BarChart data={dynamicWeeklyTrend}>
                                            <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.90 0.01 240)" />
                                            <XAxis dataKey="day" fontSize={12} stroke="oklch(0.5 0.02 240)" />
                                            <YAxis fontSize={12} stroke="oklch(0.5 0.02 240)" />
                                            <Tooltip
                                                contentStyle={{
                                                    backgroundColor: "oklch(1 0 0)",
                                                    border: "1px solid oklch(0.90 0.01 240)",
                                                    borderRadius: "8px",
                                                    fontSize: "12px",
                                                }}
                                            />
                                            <Legend />
                                            <Bar dataKey="complaints" fill="oklch(0.45 0.15 240)" radius={[4, 4, 0, 0]} name="New Complaints" />
                                            <Bar dataKey="resolved" fill="oklch(0.55 0.16 145)" radius={[4, 4, 0, 0]} name="Resolved" />
                                        </BarChart>
                                    </ResponsiveContainer>
                                </CardContent>
                            </Card>

                            <Card className="border-border bg-card">
                                <CardHeader>
                                    <CardTitle className="flex items-center gap-2 text-card-foreground">
                                        <Activity className="h-5 w-5 text-primary" />
                                        Complaints by Category
                                    </CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <div className="flex items-center justify-center">
                                        <ResponsiveContainer width="100%" height={280}>
                                            <PieChart>
                                                <Pie
                                                    data={dynamicCategoryData}
                                                    cx="50%"
                                                    cy="50%"
                                                    innerRadius={60}
                                                    outerRadius={100}
                                                    paddingAngle={4}
                                                    dataKey="value"
                                                    label={({ name, percent }) =>
                                                        `${name} ${(percent * 100).toFixed(0)}%`
                                                    }
                                                    fontSize={11}
                                                >
                                                    {dynamicCategoryData.map((entry, index) => (
                                                        <Cell key={`cell-${index}`} fill={entry.color} />
                                                    ))}
                                                </Pie>
                                                <Tooltip />
                                            </PieChart>
                                        </ResponsiveContainer>
                                    </div>
                                </CardContent>
                            </Card>

                            <Card className="border-border bg-card lg:col-span-2">
                                <CardHeader>
                                    <CardTitle className="flex items-center gap-2 text-card-foreground">
                                        <TrendingUp className="h-5 w-5 text-primary" />
                                        30-Day Resolution Rate Trend
                                    </CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <ResponsiveContainer width="100%" height={250}>
                                        <LineChart data={dynamicResolutionRate}>
                                            <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.90 0.01 240)" />
                                            <XAxis dataKey="day" fontSize={12} stroke="oklch(0.5 0.02 240)" label={{ value: "Day", position: "bottom", fontSize: 12 }} />
                                            <YAxis fontSize={12} domain={[75, 100]} stroke="oklch(0.5 0.02 240)" label={{ value: "Rate %", angle: -90, position: "insideLeft", fontSize: 12 }} />
                                            <Tooltip />
                                            <Line type="monotone" dataKey="rate" stroke="oklch(0.45 0.15 240)" strokeWidth={2} dot={{ fill: "oklch(0.45 0.15 240)", r: 4 }} name="Resolution Rate %" />
                                        </LineChart>
                                    </ResponsiveContainer>
                                </CardContent>
                            </Card>
                        </div>
                    </TabsContent>

                    <TabsContent value="complaints">
                        <div className="flex flex-col gap-3">
                            <div className="flex items-center justify-between mb-2">
                                <h3 className="text-lg font-semibold text-foreground">Recent Complaints (Live)</h3>
                                <span className="flex items-center gap-2 text-sm text-muted-foreground">
                                    <span className="h-2 w-2 rounded-full bg-success animate-pulse" />
                                    Auto-refreshing
                                </span>
                            </div>

                            {dynamicLiveIssues.slice(0, 10).map((complaint) => {
                                const Icon = complaint.icon || Activity
                                return (
                                    <Card key={complaint.id} className="border-border bg-card hover:border-primary/20 transition-colors">
                                        <CardContent className="p-4">
                                            <div className="flex items-start gap-4">
                                                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-secondary shrink-0">
                                                    <Icon className="h-5 w-5 text-secondary-foreground" />
                                                </div>
                                                <div className="flex-1 min-w-0">
                                                    <div className="flex items-start justify-between gap-2">
                                                        <div>
                                                            <h4 className="font-medium text-card-foreground line-clamp-1">{complaint.title}</h4>
                                                            <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                                                                <span className="font-mono">{complaint.complaint_id}</span>
                                                                <span className="flex items-center gap-1">
                                                                    <MapPin className="h-3 w-3" />
                                                                    {complaint.ward}
                                                                </span>
                                                                <span>{complaint.time}</span>
                                                            </div>
                                                        </div>
                                                        <div className="flex items-center gap-2 shrink-0">
                                                            <Badge className={`text-xs ${getPriorityColor(complaint.priority)}`}>
                                                                {complaint.priority}
                                                            </Badge>
                                                            <Badge className={`text-xs ${getStatusColor(complaint.status)}`}>
                                                                {complaint.status}
                                                            </Badge>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="mt-3 flex gap-2 ml-14">
                                                <Button variant="outline" size="sm">Assign Crew</Button>
                                                <Button variant="outline" size="sm">View Details</Button>
                                                <Button variant="outline" size="sm">Escalate</Button>
                                            </div>
                                        </CardContent>
                                    </Card>
                                )
                            })}
                        </div>
                    </TabsContent>

                    <TabsContent value="resources">
                        <div className="grid gap-6 lg:grid-cols-3 mb-6">
                            <Card className="border-border bg-card">
                                <CardContent className="flex items-center gap-4 p-4">
                                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-success/10">
                                        <UserCheck className="h-6 w-6 text-success" />
                                    </div>
                                    <div>
                                        <p className="text-2xl font-bold text-card-foreground">4</p>
                                        <p className="text-sm text-muted-foreground">Active Teams</p>
                                    </div>
                                </CardContent>
                            </Card>
                            <Card className="border-border bg-card">
                                <CardContent className="flex items-center gap-4 p-4">
                                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                                        <Users className="h-6 w-6 text-primary" />
                                    </div>
                                    <div>
                                        <p className="text-2xl font-bold text-card-foreground">28</p>
                                        <p className="text-sm text-muted-foreground">Field Workers</p>
                                    </div>
                                </CardContent>
                            </Card>
                            <Card className="border-border bg-card">
                                <CardContent className="flex items-center gap-4 p-4">
                                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-accent/10">
                                        <AlertTriangle className="h-6 w-6 text-accent" />
                                    </div>
                                    <div>
                                        <p className="text-2xl font-bold text-card-foreground">11</p>
                                        <p className="text-sm text-muted-foreground">Active Jobs</p>
                                    </div>
                                </CardContent>
                            </Card>
                        </div>

                        <div className="flex flex-col gap-3">
                            {fieldCrews.map((crew) => (
                                <Card key={crew.name} className="border-border bg-card">
                                    <CardContent className="p-4">
                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center gap-4">
                                                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                                                    <Users className="h-5 w-5 text-primary" />
                                                </div>
                                                <div>
                                                    <h4 className="font-medium text-card-foreground">{crew.name}</h4>
                                                    <div className="flex items-center gap-3 text-xs text-muted-foreground mt-1">
                                                        <span className="flex items-center gap-1">
                                                            <MapPin className="h-3 w-3" />
                                                            {crew.zone}
                                                        </span>
                                                        <span>Lead: {crew.lead}</span>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="flex items-center gap-3">
                                                <span className="text-sm text-muted-foreground">{crew.jobs} jobs</span>
                                                <Badge className={`${getStatusColor(crew.status)}`}>
                                                    {crew.status === "Active" && <Loader2 className="h-3 w-3 mr-1 animate-spin" />}
                                                    {crew.status}
                                                </Badge>
                                            </div>
                                        </div>
                                    </CardContent>
                                </Card>
                            ))}
                        </div>
                    </TabsContent>

                    <TabsContent value="wards">
                        <div className="flex flex-col gap-3">
                            {wardPerformance.map((ward) => (
                                <Card key={ward.ward} className="border-border bg-card">
                                    <CardContent className="p-4">
                                        <div className="flex items-center justify-between mb-3">
                                            <div>
                                                <h4 className="font-medium text-card-foreground">{ward.ward}</h4>
                                                <p className="text-xs text-muted-foreground mt-0.5">
                                                    {ward.resolved} of {ward.total} complaints resolved
                                                </p>
                                            </div>
                                            <span className={`text-lg font-bold ${ward.rate >= 90 ? "text-success" : ward.rate >= 85 ? "text-primary" : "text-accent"}`}>
                                                {ward.rate}%
                                            </span>
                                        </div>
                                        <Progress value={ward.rate} className="h-2" />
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
