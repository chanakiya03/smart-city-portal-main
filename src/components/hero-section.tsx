"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import {
    ArrowRight,
    Users,
    Globe,
    Shield,
    Zap,
    Droplets,
    Trash2,
} from "lucide-react"

const quickStats = [
    { label: "Issues Resolved", value: "24,589", icon: Zap },
    { label: "Water Supply Uptime", value: "97.3%", icon: Droplets },
    { label: "Waste Collected Today", value: "812 T", icon: Trash2 },
]

export function HeroSection() {
    return (
        <section className="relative overflow-hidden bg-primary">
            <div className="absolute inset-0 opacity-10">
                <div className="absolute top-0 left-0 w-96 h-96 rounded-full bg-accent blur-3xl" />
                <div className="absolute bottom-0 right-0 w-80 h-80 rounded-full bg-primary-foreground blur-3xl" />
            </div>

            <div className="relative mx-auto max-w-7xl px-4 py-16 md:py-24">
                <div className="max-w-3xl">
                    <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-primary-foreground/10 px-4 py-1.5 text-sm text-primary-foreground/90 backdrop-blur">
                        <span className="h-2 w-2 rounded-full bg-accent animate-pulse" />
                        Live City Dashboard
                    </div>

                    <h2 className="text-4xl font-bold tracking-tight text-primary-foreground md:text-6xl leading-tight text-balance">
                        Smarter Cities for a <span className="text-accent">Better Tamil Nadu</span>
                    </h2>

                    <p className="mt-6 max-w-xl text-lg text-primary-foreground/80 leading-relaxed">
                        Your one-stop portal for civic services, tourism, and city administration.
                        Report issues, explore heritage, and manage resources -- all in one place.
                    </p>

                    <div className="mt-8 flex flex-wrap gap-3">
                        <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 gap-2">
                            <Link href="/citizen">
                                <Users className="h-5 w-5" />
                                I am a Citizen
                            </Link>
                        </Button>
                        <Button asChild size="lg" variant="outline" className="bg-transparent border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 gap-2">
                            <Link href="/tourist">
                                <Globe className="h-5 w-5" />
                                I am a Tourist
                            </Link>
                        </Button>
                        <Button asChild size="lg" variant="outline" className="bg-transparent border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 gap-2">
                            <Link href="/authority">
                                <Shield className="h-5 w-5" />
                                Authority Login
                            </Link>
                        </Button>
                    </div>
                </div>

                <div className="mt-12 grid gap-4 md:grid-cols-3">
                    {quickStats.map((stat) => (
                        <div
                            key={stat.label}
                            className="flex items-center gap-4 rounded-xl bg-primary-foreground/10 p-4 backdrop-blur"
                        >
                            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-accent/20">
                                <stat.icon className="h-6 w-6 text-accent" />
                            </div>
                            <div>
                                <p className="text-2xl font-bold text-primary-foreground">{stat.value}</p>
                                <p className="text-sm text-primary-foreground/70">{stat.label}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
