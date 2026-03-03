"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import {
    Phone,
    Flame,
    Stethoscope,
    Shield,
    Car,
    Siren,
} from "lucide-react"

const emergencyNumbers = [
    { label: "Police", number: "100", icon: Shield, color: "bg-primary text-primary-foreground" },
    { label: "Fire", number: "101", icon: Flame, color: "bg-destructive text-primary-foreground" },
    { label: "Ambulance", number: "108", icon: Stethoscope, color: "bg-success text-success-foreground" },
    { label: "Women Helpline", number: "1091", icon: Phone, color: "bg-accent text-accent-foreground" },
    { label: "Traffic Police", number: "103", icon: Car, color: "bg-warning text-warning-foreground" },
    { label: "Unified Emergency", number: "112", icon: Siren, color: "bg-primary text-primary-foreground" },
]

export function EmergencyBanner() {
    return (
        <section className="py-12 bg-card">
            <div className="mx-auto max-w-7xl px-4">
                <div className="mb-8 text-center">
                    <h3 className="text-3xl font-bold text-foreground text-balance">Emergency Numbers</h3>
                    <p className="mt-2 text-muted-foreground">
                        Save these numbers. Available 24/7 across Tamil Nadu.
                    </p>
                </div>

                <div className="grid gap-3 grid-cols-2 sm:grid-cols-3 lg:grid-cols-6">
                    {emergencyNumbers.map((item) => (
                        <Card key={item.label} className="border-border">
                            <CardContent className="flex flex-col items-center gap-3 p-4 text-center">
                                <div className={`flex h-12 w-12 items-center justify-center rounded-full ${item.color}`}>
                                    <item.icon className="h-6 w-6" />
                                </div>
                                <div>
                                    <p className="text-sm font-medium text-card-foreground">{item.label}</p>
                                    <p className="text-lg font-bold font-mono text-primary">{item.number}</p>
                                </div>
                                <Button
                                    variant="outline"
                                    size="sm"
                                    className="w-full text-xs"
                                    asChild
                                >
                                    <a href={`tel:${item.number}`}>Call Now</a>
                                </Button>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    )
}
