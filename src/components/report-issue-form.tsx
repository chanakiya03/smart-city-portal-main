"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import {
    AlertTriangle,
    Droplets,
    Trash2,
    Zap,
    Construction,
    Trees,
    MapPin,
    Camera,
    CheckCircle2,
    ArrowLeft,
    Send,
    Info,
    Loader2
} from "lucide-react"

const issueCategories = [
    { value: "pothole", label: "Pothole / Road Damage", icon: AlertTriangle },
    { value: "water", label: "Water Supply Issue", icon: Droplets },
    { value: "garbage", label: "Garbage / Waste", icon: Trash2 },
    { value: "electricity", label: "Streetlight / Power", icon: Zap },
    { value: "construction", label: "Illegal Construction", icon: Construction },
    { value: "park", label: "Parks / Public Spaces", icon: Trees },
]

const districts = [
    "Chennai", "Coimbatore", "Madurai", "Tiruchirappalli", "Salem",
    "Tirunelveli", "Erode", "Vellore", "Thoothukudi", "Thanjavur",
    "Dindigul", "Kancheepuram", "Cuddalore", "Villupuram",
]

export function ReportIssueForm() {
    const [submitted, setSubmitted] = useState(false)
    const [responseId, setResponseId] = useState("")
    const [category, setCategory] = useState("")
    const [district, setDistrict] = useState("")
    const [loading, setLoading] = useState(false)
    const [locationLoading, setLocationLoading] = useState(false)
    const [addressInput, setAddressInput] = useState("")

    const handleGetLocation = () => {
        if (!navigator.geolocation) {
            alert("Geolocation is not supported by your browser")
            return
        }

        setLocationLoading(true)
        navigator.geolocation.getCurrentPosition(
            async (position) => {
                const { latitude, longitude } = position.coords
                try {
                    // Free reverse geocoding API for demonstration
                    const res = await fetch(`https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${latitude}&longitude=${longitude}&localityLanguage=en`)
                    if (res.ok) {
                        const data = await res.json()
                        setAddressInput(`${data.locality || data.city || ''}, ${data.principalSubdivision || ''}`)

                        // Try to auto-select district if it matches one in our list
                        const foundCity = districts.find(d => data.city?.includes(d) || data.locality?.includes(d))
                        if (foundCity) {
                            setDistrict(foundCity)
                        }
                    }
                } catch (e) {
                    console.error("Reverse geocoding failed", e)
                    // Fallback to just coordinates
                    setAddressInput(`${latitude.toFixed(4)}, ${longitude.toFixed(4)}`)
                } finally {
                    setLocationLoading(false)
                }
            },
            async (error) => {
                console.warn("Geolocation permission denied/failed:", error.message || error)

                // Fallback 1: Try to get location based on IP address since browser blocked GPS
                try {
                    const ipRes = await fetch("http://ip-api.com/json/")
                    if (ipRes.ok) {
                        const ipData = await ipRes.json()
                        if (ipData.status === "success") {
                            setAddressInput(`${ipData.city || ''}, ${ipData.regionName || ''}`)

                            // Try to auto-select district
                            const foundCity = districts.find(d => ipData.city?.includes(d) || ipData.regionName?.includes(d))
                            if (foundCity) {
                                setDistrict(foundCity)
                            }
                            setLocationLoading(false)
                            return
                        }
                    }
                } catch (ipErr) {
                    console.error("IP fallback failed", ipErr)
                }

                // Fallback 2: Hardcoded demo if offline or strictly blocked
                setDistrict("Tirunelveli")
                setAddressInput("Tirunelveli, Tamil Nadu")
                setLocationLoading(false)
            },
            { enableHighAccuracy: true }
        )
    }

    if (submitted) {
        return (
            <div className="bg-background py-20 px-4">
                <div className="mx-auto max-w-lg text-center">
                    <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-success/10">
                        <CheckCircle2 className="h-10 w-10 text-success" />
                    </div>
                    <h2 className="text-2xl font-bold text-foreground">Issue Reported Successfully</h2>
                    <p className="mt-3 text-muted-foreground">
                        Your complaint has been registered with ID{" "}
                        <span className="font-mono font-bold text-primary">{responseId}</span>.
                        You will receive SMS updates on your registered mobile number.
                    </p>
                    <div className="mt-4 rounded-lg bg-secondary p-4 text-sm text-secondary-foreground">
                        <p className="font-medium">Expected resolution time: 3-5 working days</p>
                        <p className="mt-1 text-muted-foreground">
                            For urgent issues, call the control room at 1800-425-1600
                        </p>
                    </div>
                    <div className="mt-8 flex justify-center gap-3">
                        <Button asChild>
                            <Link href="/citizen">Track Complaint</Link>
                        </Button>
                        <Button variant="outline" onClick={() => setSubmitted(false)}>
                            Report Another
                        </Button>
                    </div>
                </div>
            </div>
        )
    }

    return (
        <div className="bg-background">
            <div className="bg-primary py-8 px-4">
                <div className="mx-auto max-w-3xl">
                    <Link
                        href="/citizen"
                        className="mb-4 inline-flex items-center gap-2 text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors"
                    >
                        <ArrowLeft className="h-4 w-4" />
                        Back to Citizen Portal
                    </Link>
                    <h2 className="text-2xl font-bold text-primary-foreground md:text-3xl">
                        Report a Civic Issue
                    </h2>
                    <p className="mt-2 text-primary-foreground/80">
                        Help improve your city by reporting problems you encounter
                    </p>
                </div>
            </div>

            <div className="mx-auto max-w-3xl px-4 py-8">
                <div className="mb-6 flex items-start gap-3 rounded-lg bg-primary/5 border border-primary/10 p-4">
                    <Info className="h-5 w-5 text-primary mt-0.5 shrink-0" />
                    <div className="text-sm text-foreground">
                        <p className="font-medium">Before reporting</p>
                        <p className="mt-1 text-muted-foreground">
                            Check if a similar issue already exists in your area. Duplicate reports are merged automatically.
                            Include photos for faster resolution.
                        </p>
                    </div>
                </div>

                <form
                    onSubmit={async (e) => {
                        e.preventDefault()
                        if (!category || !district) {
                            alert('Please select a category and district.')
                            return
                        }
                        setLoading(true)
                        const form = e.currentTarget as HTMLFormElement

                        const payload = {
                            category: category,
                            district: district,
                            ward: (form.elements.namedItem('ward') as HTMLInputElement).value,
                            address: addressInput,
                            title: (form.elements.namedItem('title') as HTMLInputElement).value,
                            description: (form.elements.namedItem('description') as HTMLTextAreaElement).value,
                            contact_name: (form.elements.namedItem('name') as HTMLInputElement).value,
                            contact_phone: (form.elements.namedItem('phone') as HTMLInputElement).value,
                            contact_email: (form.elements.namedItem('email') as HTMLInputElement).value,
                        }

                        try {
                            const res = await fetch('http://localhost:8000/api/issues/', {
                                method: 'POST',
                                headers: { 'Content-Type': 'application/json' },
                                body: JSON.stringify(payload)
                            })
                            if (res.ok) {
                                const data = await res.json()
                                setResponseId(data.complaint_id)
                                setSubmitted(true)
                            } else {
                                alert('Failed to submit issue')
                            }
                        } catch (err) {
                            console.error(err)
                            alert('Error connecting to backend server')
                        } finally {
                            setLoading(false)
                        }
                    }}
                >
                    <div className="flex flex-col gap-6">
                        <Card className="border-border bg-card">
                            <CardHeader>
                                <CardTitle className="text-lg text-card-foreground">Issue Category</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="grid gap-3 grid-cols-2 sm:grid-cols-3">
                                    {issueCategories.map((cat) => (
                                        <button
                                            key={cat.value}
                                            type="button"
                                            onClick={() => setCategory(cat.value)}
                                            className={`flex flex-col items-center gap-2 rounded-lg border p-4 text-center transition-all cursor-pointer ${category === cat.value
                                                ? "border-primary bg-primary/5 text-primary"
                                                : "border-border bg-card text-card-foreground hover:border-primary/30"
                                                }`}
                                        >
                                            <cat.icon className="h-6 w-6" />
                                            <span className="text-xs font-medium">{cat.label}</span>
                                        </button>
                                    ))}
                                </div>
                            </CardContent>
                        </Card>

                        <Card className="border-border bg-card">
                            <CardHeader>
                                <CardTitle className="text-lg text-card-foreground">Location Details</CardTitle>
                            </CardHeader>
                            <CardContent className="flex flex-col gap-4">
                                <div className="grid gap-4 sm:grid-cols-2">
                                    <div className="flex flex-col gap-2">
                                        <Label htmlFor="district" className="text-foreground">District</Label>
                                        <Select onValueChange={setDistrict}>
                                            <SelectTrigger id="district">
                                                <SelectValue placeholder="Select district" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                {districts.map((d) => (
                                                    <SelectItem key={d} value={d}>
                                                        {d}
                                                    </SelectItem>
                                                ))}
                                            </SelectContent>
                                        </Select>
                                    </div>
                                    <div className="flex flex-col gap-2">
                                        <Label htmlFor="ward" className="text-foreground">Ward Number</Label>
                                        <Input id="ward" name="ward" placeholder="e.g. Ward 125" required />
                                    </div>
                                </div>

                                <div className="flex flex-col gap-2">
                                    <Label htmlFor="address" className="text-foreground">Full Address / Landmark</Label>
                                    <Input
                                        id="address"
                                        name="address"
                                        placeholder="e.g. Near Saravana Stores, T. Nagar"
                                        value={addressInput}
                                        onChange={(e) => setAddressInput(e.target.value)}
                                        required
                                    />
                                </div>

                                <Button
                                    type="button"
                                    variant="outline"
                                    className="gap-2 self-start"
                                    onClick={handleGetLocation}
                                    disabled={locationLoading}
                                >
                                    {locationLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : <MapPin className="h-4 w-4" />}
                                    {locationLoading ? "Locating..." : "Use My Current Location"}
                                </Button>
                            </CardContent>
                        </Card>

                        <Card className="border-border bg-card">
                            <CardHeader>
                                <CardTitle className="text-lg text-card-foreground">Issue Description</CardTitle>
                            </CardHeader>
                            <CardContent className="flex flex-col gap-4">
                                <div className="flex flex-col gap-2">
                                    <Label htmlFor="title" className="text-foreground">Short Title</Label>
                                    <Input id="title" name="title" placeholder="e.g. Large pothole near bus stop" required />
                                </div>
                                <div className="flex flex-col gap-2">
                                    <Label htmlFor="description" className="text-foreground">Detailed Description</Label>
                                    <Textarea
                                        id="description"
                                        name="description"
                                        placeholder="Describe the issue in detail - size, severity, how long it's been there, any danger to public..."
                                        rows={4}
                                        required
                                    />
                                </div>
                                <div className="flex flex-col gap-2">
                                    <Label className="text-foreground">Attach Photos (optional)</Label>
                                    <div className="flex items-center justify-center rounded-lg border-2 border-dashed border-border p-8 bg-secondary/50 cursor-pointer hover:bg-secondary transition-colors">
                                        <div className="text-center">
                                            <Camera className="mx-auto h-8 w-8 text-muted-foreground" />
                                            <p className="mt-2 text-sm text-muted-foreground">
                                                Click to upload or drag and drop
                                            </p>
                                            <p className="text-xs text-muted-foreground mt-1">
                                                PNG, JPG up to 5MB each (max 3 photos)
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>

                        <Card className="border-border bg-card">
                            <CardHeader>
                                <CardTitle className="text-lg text-card-foreground">Your Contact Info</CardTitle>
                            </CardHeader>
                            <CardContent className="flex flex-col gap-4">
                                <div className="grid gap-4 sm:grid-cols-2">
                                    <div className="flex flex-col gap-2">
                                        <Label htmlFor="name" className="text-foreground">Full Name</Label>
                                        <Input id="name" name="name" placeholder="Your name" required />
                                    </div>
                                    <div className="flex flex-col gap-2">
                                        <Label htmlFor="phone" className="text-foreground">Mobile Number</Label>
                                        <Input id="phone" name="phone" placeholder="+91 98765 43210" type="tel" required />
                                    </div>
                                </div>
                                <div className="flex flex-col gap-2">
                                    <Label htmlFor="email" className="text-foreground">Email (optional)</Label>
                                    <Input id="email" name="email" placeholder="your@email.com" type="email" />
                                </div>
                            </CardContent>
                        </Card>

                        <Button disabled={loading} type="submit" size="lg" className="gap-2 bg-accent text-accent-foreground hover:bg-accent/90">
                            {loading ? <Loader2 className="h-5 w-5 animate-spin" /> : <Send className="h-5 w-5" />}
                            {loading ? "Submitting..." : "Submit Report"}
                        </Button>
                    </div>
                </form>
            </div>
        </div>
    )
}
