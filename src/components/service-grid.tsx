"use client"

import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import {
    AlertTriangle,
    Droplets,
    Trash2,
    Zap,
    Construction,
    Trees,
    Stethoscope,
    GraduationCap,
    Bus,
    ArrowRight,
} from "lucide-react"

const services = [
    {
        icon: AlertTriangle,
        title: "Report Pothole",
        description: "Report road damage and potholes for quick repair",
        href: "/citizen/report",
        color: "bg-destructive/10 text-destructive",
    },
    {
        icon: Droplets,
        title: "Water Supply",
        description: "Track water supply schedules and report disruptions",
        href: "/citizen/report",
        color: "bg-primary/10 text-primary",
    },
    {
        icon: Trash2,
        title: "Garbage Collection",
        description: "Report missed pickups and track collection schedules",
        href: "/citizen/report",
        color: "bg-success/10 text-success",
    },
    {
        icon: Zap,
        title: "Power Outage",
        description: "Report electricity issues and check restoration status",
        href: "/citizen/report",
        color: "bg-warning/10 text-warning-foreground",
    },
    {
        icon: Construction,
        title: "Road & Infrastructure",
        description: "Construction updates and traffic diversions",
        href: "/citizen/report",
        color: "bg-accent/10 text-accent",
    },
    {
        icon: Trees,
        title: "Parks & Gardens",
        description: "Public parks info, maintenance requests",
        href: "/citizen/report",
        color: "bg-success/10 text-success",
    },
    {
        icon: Stethoscope,
        title: "Health Services",
        description: "Government hospitals, PHCs, vaccination drives",
        href: "/citizen",
        color: "bg-destructive/10 text-destructive",
    },
    {
        icon: GraduationCap,
        title: "Education",
        description: "Government schools, scholarships, admissions",
        href: "/citizen",
        color: "bg-primary/10 text-primary",
    },
    {
        icon: Bus,
        title: "Public Transport",
        description: "Bus routes, metro schedules, and auto stands",
        href: "/citizen",
        color: "bg-accent/10 text-accent",
    },
]

export function ServicesGrid() {
    return (
        <section className="py-16 bg-background">
            <div className="mx-auto max-w-7xl px-4">
                <div className="mb-10 text-center">
                    <h3 className="text-3xl font-bold text-foreground text-balance">Civic Services</h3>
                    <p className="mt-2 text-muted-foreground">
                        Quick access to all municipal services and grievance reporting
                    </p>
                </div>

                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {services.map((service) => (
                        <Link key={service.title} href={service.href}>
                            <Card className="group h-full border-border transition-all hover:border-primary/30 hover:shadow-lg cursor-pointer">
                                <CardContent className="flex items-start gap-4 p-5">
                                    <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-lg ${service.color}`}>
                                        <service.icon className="h-6 w-6" />
                                    </div>
                                    <div className="flex-1">
                                        <h4 className="font-semibold text-card-foreground group-hover:text-primary transition-colors">
                                            {service.title}
                                        </h4>
                                        <p className="mt-1 text-sm text-muted-foreground leading-relaxed">
                                            {service.description}
                                        </p>
                                    </div>
                                    <ArrowRight className="h-5 w-5 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity mt-1" />
                                </CardContent>
                            </Card>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    )
}
