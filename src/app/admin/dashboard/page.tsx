"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardFooter, CardDescription } from "@/components/ui/card"
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
    Loader2,
    CheckCircle2,
    Clock,
    Trash2,
    LogOut,
    UserPlus,
    User,
    Lock,
    Phone
} from "lucide-react"

// Types matching the backend Issue model
interface Issue {
    id: number
    complaint_id: string
    title: string
    category: string
    district: string
    status: string
    created_at: string
}

export default function AdminDashboardPage() {
    const [issues, setIssues] = useState<Issue[]>([])
    const [loading, setLoading] = useState(true)
    const [adminUser, setAdminUser] = useState<any>(null)
    const router = useRouter()

    // Create Admin Form State
    const [newName, setNewName] = useState("")
    const [newPhone, setNewPhone] = useState("")
    const [newPassword, setNewPassword] = useState("")
    const [createLoading, setCreateLoading] = useState(false)
    const [createMsg, setCreateMsg] = useState({ type: "", text: "" })

    useEffect(() => {
        // Simple auth check
        const storedAdmin = localStorage.getItem("smart_city_admin")
        if (!storedAdmin) {
            router.push("/admin/login")
            return
        }
        setAdminUser(JSON.parse(storedAdmin))
        fetchIssues()
    }, [router])

    const fetchIssues = async () => {
        try {
            const res = await fetch("http://localhost:8000/api/issues/")
            if (res.ok) {
                const data = await res.json()
                setIssues(data)
            }
        } catch (err) {
            console.error("Failed to fetch issues", err)
        } finally {
            setLoading(false)
        }
    }

    const updateIssueStatus = async (id: number, newStatus: string) => {
        try {
            const res = await fetch(`http://localhost:8000/api/issues/${id}/`, {
                method: "PATCH",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ status: newStatus }),
            })
            if (res.ok) {
                setIssues(issues.map(iss => iss.id === id ? { ...iss, status: newStatus } : iss))
            }
        } catch (err) {
            console.error(`Failed to update issue ${id}`, err)
        }
    }

    const deleteIssue = async (id: number) => {
        if (!confirm("Are you sure you want to delete this issue? This cannot be undone.")) return

        try {
            const res = await fetch(`http://localhost:8000/api/issues/${id}/`, {
                method: "DELETE",
            })
            if (res.ok) {
                setIssues(issues.filter(iss => iss.id !== id))
            }
        } catch (err) {
            console.error(`Failed to delete issue ${id}`, err)
        }
    }

    const handleCreateAdmin = async (e: React.FormEvent) => {
        e.preventDefault()
        setCreateLoading(true)
        setCreateMsg({ type: "", text: "" })

        try {
            const res = await fetch("http://localhost:8000/api/admin/signup/", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ name: newName, phone: newPhone, password: newPassword }),
            })

            const data = await res.json()
            if (res.ok && data.success) {
                setCreateMsg({ type: "success", text: "New admin created successfully!" })
                setNewName("")
                setNewPhone("")
                setNewPassword("")
            } else {
                setCreateMsg({ type: "error", text: data.errors?.name?.[0] || "Failed to create admin" })
            }
        } catch (err) {
            setCreateMsg({ type: "error", text: "Server error occurred" })
        } finally {
            setCreateLoading(false)
        }
    }

    const handleLogout = () => {
        localStorage.removeItem("smart_city_admin")
        router.push("/admin/login")
    }

    const getStatusBadge = (status: string) => {
        switch (status) {
            case "Resolved":
                return <Badge variant="outline" className="bg-success/10 text-success border-success/20">Resolved</Badge>
            case "In Progress":
                return <Badge variant="outline" className="bg-warning/10 text-warning-foreground border-warning/20">In Progress</Badge>
            default:
                return <Badge variant="outline" className="bg-primary/10 text-primary border-primary/20">{status}</Badge>
        }
    }

    if (!adminUser) return null // Prevent flashing before redirect

    return (
        <div className="min-h-screen bg-background p-4 md:p-8">
            <div className="mx-auto max-w-7xl space-y-8">

                {/* Header */}
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-card p-6 rounded-xl border border-border shadow-sm">
                    <div>
                        <h1 className="text-3xl font-bold text-foreground">Admin Workspace</h1>
                        <p className="text-muted-foreground mt-1">Welcome back, <span className="font-semibold text-primary">{adminUser.name}</span></p>
                    </div>
                    <Button variant="outline" onClick={handleLogout} className="gap-2 text-destructive hover:bg-destructive/10">
                        <LogOut className="h-4 w-4" />
                        Logout
                    </Button>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                    {/* Left Column: Issue Management (Takes up 2/3 width) */}
                    <div className="lg:col-span-2 space-y-6">
                        <Card className="border-border bg-card shadow-sm h-full flex flex-col">
                            <CardHeader>
                                <CardTitle className="text-xl">Reported Issues</CardTitle>
                                <CardDescription>Manage and update citizen civic complaints</CardDescription>
                            </CardHeader>
                            <CardContent className="flex-1">
                                {loading ? (
                                    <div className="flex justify-center p-12">
                                        <Loader2 className="h-8 w-8 animate-spin text-primary" />
                                    </div>
                                ) : issues.length === 0 ? (
                                    <div className="text-center p-12 text-muted-foreground border-2 border-dashed rounded-lg">
                                        No issues reported yet.
                                    </div>
                                ) : (
                                    <div className="rounded-md border border-border overflow-hidden">
                                        <Table>
                                            <TableHeader className="bg-muted/50">
                                                <TableRow>
                                                    <TableHead>Issue ID / Title</TableHead>
                                                    <TableHead>Location</TableHead>
                                                    <TableHead>Status</TableHead>
                                                    <TableHead className="text-right">Admin Actions</TableHead>
                                                </TableRow>
                                            </TableHeader>
                                            <TableBody>
                                                {issues.map((issue) => (
                                                    <TableRow key={issue.id}>
                                                        <TableCell>
                                                            <div className="font-medium text-foreground">{issue.complaint_id}</div>
                                                            <div className="text-sm text-muted-foreground truncate max-w-[200px]">{issue.title}</div>
                                                        </TableCell>
                                                        <TableCell>{issue.district}</TableCell>
                                                        <TableCell>{getStatusBadge(issue.status)}</TableCell>
                                                        <TableCell className="text-right space-x-2">
                                                            <Button
                                                                size="sm"
                                                                variant="outline"
                                                                className={`h-8 border-success/50 hover:bg-success/10 ${issue.status === 'Resolved' ? 'bg-success/20 text-success' : 'text-success'}`}
                                                                onClick={() => updateIssueStatus(issue.id, "Resolved")}
                                                                title="Clear / Mark as Resolved"
                                                            >
                                                                <CheckCircle2 className="h-4 w-4" />
                                                            </Button>
                                                            <Button
                                                                size="sm"
                                                                variant="outline"
                                                                className={`h-8 border-warning/50 hover:bg-warning/10 ${issue.status === 'In Progress' ? 'bg-warning/20 text-warning-foreground' : 'text-warning-foreground'}`}
                                                                onClick={() => updateIssueStatus(issue.id, "In Progress")}
                                                                title="Mark as Pending / In Progress"
                                                            >
                                                                <Clock className="h-4 w-4" />
                                                            </Button>
                                                            <Button
                                                                size="sm"
                                                                variant="outline"
                                                                className="h-8 border-destructive/50 text-destructive hover:bg-destructive/10"
                                                                onClick={() => deleteIssue(issue.id)}
                                                                title="Delete Issue"
                                                            >
                                                                <Trash2 className="h-4 w-4" />
                                                            </Button>
                                                        </TableCell>
                                                    </TableRow>
                                                ))}
                                            </TableBody>
                                        </Table>
                                    </div>
                                )}
                            </CardContent>
                        </Card>
                    </div>

                    {/* Right Column: Create Admin */}
                    <div className="space-y-6">
                        <Card className="border-border bg-card shadow-sm sticky top-8">
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2 text-xl">
                                    <UserPlus className="h-5 w-5 text-primary" />
                                    Register New Admin
                                </CardTitle>
                                <CardDescription>Create credentials for new municipal staff</CardDescription>
                            </CardHeader>
                            <form onSubmit={handleCreateAdmin}>
                                <CardContent className="space-y-4">
                                    {createMsg.text && (
                                        <div className={`p-3 text-sm rounded-md text-center ${createMsg.type === 'success' ? 'bg-success/15 text-success' : 'bg-destructive/15 text-destructive'}`}>
                                            {createMsg.text}
                                        </div>
                                    )}
                                    <div className="space-y-2">
                                        <Label htmlFor="newName">Full Name / Username</Label>
                                        <div className="relative">
                                            <User className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                                            <Input
                                                id="newName"
                                                placeholder="e.g. jdoe_admin"
                                                className="pl-10"
                                                value={newName}
                                                onChange={(e) => setNewName(e.target.value)}
                                                required
                                            />
                                        </div>
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="newPhone">Phone Number</Label>
                                        <div className="relative">
                                            <Phone className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                                            <Input
                                                id="newPhone"
                                                placeholder="+91 98765 43210"
                                                className="pl-10"
                                                value={newPhone}
                                                onChange={(e) => setNewPhone(e.target.value)}
                                                required
                                            />
                                        </div>
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="newPassword">Assign Password</Label>
                                        <div className="relative">
                                            <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                                            <Input
                                                id="newPassword"
                                                type="password"
                                                placeholder="••••••••"
                                                className="pl-10"
                                                value={newPassword}
                                                onChange={(e) => setNewPassword(e.target.value)}
                                                required
                                                minLength={6}
                                            />
                                        </div>
                                    </div>
                                </CardContent>
                                <CardFooter>
                                    <Button type="submit" className="w-full bg-primary" disabled={createLoading}>
                                        {createLoading ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : null}
                                        {createLoading ? "Creating..." : "Create Admin Account"}
                                    </Button>
                                </CardFooter>
                            </form>
                        </Card>
                    </div>

                </div>
            </div>
        </div>
    )
}
