"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import {
    Menu,
    Phone,
    Shield,
    MapPin,
    Users,
    Building2,
    Globe,
    X,
    Lock
} from "lucide-react"

const navLinks = [
    { label: "Citizens", href: "/citizen", icon: Users },
    { label: "Tourists", href: "/tourist", icon: Globe },
    { label: "Authorities", href: "/authority", icon: Shield },
]

export function Header() {
    const [open, setOpen] = useState(false)

    return (
        <header className="sticky top-0 z-50 border-b border-border bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/80">
            <div className="flex items-center justify-between px-4 py-2 text-xs bg-primary text-primary-foreground">
                <div className="flex items-center gap-4">
                    <Link href="/admin/login" className="flex items-center gap-1 font-semibold hover:text-white transition-colors border-r border-primary-foreground/30 pr-4">
                        <Lock className="h-3 w-3" />
                        Admin Login
                    </Link>
                    <span className="flex items-center gap-1">
                        <Phone className="h-3 w-3" />
                        Emergency: 112
                    </span>
                    <span className="hidden sm:inline flex items-center gap-1">
                        <MapPin className="h-3 w-3" />
                        Tamil Nadu, India
                    </span>
                </div>
                <div className="flex items-center gap-3">
                    <span>Skip to content</span>
                </div>
            </div>

            <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4">
                <Link href="/" className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
                        <Building2 className="h-6 w-6 text-primary-foreground" />
                    </div>
                    <div>
                        <h1 className="text-lg font-bold leading-tight text-foreground">
                            Smart City TN
                        </h1>
                        <p className="text-[10px] leading-tight text-muted-foreground tracking-wider uppercase">
                            Smart City Portal
                        </p>
                    </div>
                </Link>

                <nav className="hidden items-center gap-1 md:flex" aria-label="Main navigation">
                    {navLinks.map((link) => (
                        <Link
                            key={link.href}
                            href={link.href}
                            className="flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-secondary hover:text-secondary-foreground"
                        >
                            <link.icon className="h-4 w-4" />
                            {link.label}
                        </Link>
                    ))}
                    <Button asChild size="sm" className="ml-2 bg-accent text-accent-foreground hover:bg-accent/90">
                        <Link href="/citizen/report">Report Issue</Link>
                    </Button>
                </nav>

                <Sheet open={open} onOpenChange={setOpen}>
                    <SheetTrigger asChild className="md:hidden">
                        <Button variant="ghost" size="icon" aria-label="Open menu">
                            <Menu className="h-5 w-5" />
                        </Button>
                    </SheetTrigger>
                    <SheetContent side="right" className="w-80 bg-card">
                        <div className="flex items-center justify-between mb-8">
                            <span className="text-lg font-bold text-foreground">Menu</span>
                            <Button variant="ghost" size="icon" onClick={() => setOpen(false)} aria-label="Close menu">
                                <X className="h-5 w-5" />
                            </Button>
                        </div>
                        <nav className="flex flex-col gap-2" aria-label="Mobile navigation">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    onClick={() => setOpen(false)}
                                    className="flex items-center gap-3 rounded-lg px-4 py-3 text-base font-medium text-foreground transition-colors hover:bg-secondary"
                                >
                                    <link.icon className="h-5 w-5" />
                                    {link.label}
                                </Link>
                            ))}
                            <div className="my-4 border-t border-border" />
                            <Button asChild className="bg-accent text-accent-foreground hover:bg-accent/90">
                                <Link href="/citizen/report" onClick={() => setOpen(false)}>
                                    Report Issue
                                </Link>
                            </Button>

                            <div className="mt-auto pt-4 border-t border-border">
                                <Link
                                    href="/admin/login"
                                    onClick={() => setOpen(false)}
                                    className="flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
                                >
                                    <Lock className="h-4 w-4" />
                                    Admin Login
                                </Link>
                            </div>
                        </nav>
                    </SheetContent>
                </Sheet>
            </div>
        </header>
    )
}
