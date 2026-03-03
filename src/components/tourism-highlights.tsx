"use client"

import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
    MapPin,
    Clock,
    Star,
    ArrowRight,
    Landmark,
    Mountain,
    Waves,
    UtensilsCrossed,
} from "lucide-react"

const highlights = [
    {
        title: "Meenakshi Amman Temple",
        location: "Madurai",
        type: "Heritage Temple",
        rating: 4.8,
        timing: "5:00 AM - 12:30 PM, 4:00 PM - 9:30 PM",
        description: "A historic Hindu temple with stunning Dravidian architecture and 14 towering gopurams adorned with thousands of colorful sculptures.",
        icon: Landmark,
        tag: "UNESCO Tentative",
    },
    {
        title: "Marina Beach",
        location: "Chennai",
        type: "Natural Landmark",
        rating: 4.5,
        timing: "Open 24 hours",
        description: "The second longest urban beach in the world, stretching 13 km along the Bay of Bengal with iconic lighthouse views.",
        icon: Waves,
        tag: "Most Popular",
    },
    {
        title: "Nilgiri Mountains",
        location: "Ooty",
        type: "Hill Station",
        rating: 4.7,
        timing: "Best: Oct - Mar",
        description: "The Queen of Hill Stations offering lush tea gardens, toy train rides, and breathtaking views of the Western Ghats.",
        icon: Mountain,
        tag: "Hill Station",
    },
    {
        title: "Chettinad Cuisine Trail",
        location: "Sivaganga",
        type: "Food Tourism",
        rating: 4.6,
        timing: "Year-round",
        description: "Experience the spiciest cuisine of Tamil Nadu in the palatial mansions of Chettinad, known for its unique masala blends.",
        icon: UtensilsCrossed,
        tag: "Food Trail",
    },
]

export function TourismHighlights() {
    return (
        <section className="py-16 bg-background">
            <div className="mx-auto max-w-7xl px-4">
                <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
                    <div>
                        <h3 className="text-3xl font-bold text-foreground text-balance">Explore Tamil Nadu</h3>
                        <p className="mt-2 text-muted-foreground">
                            Discover temples, beaches, hill stations, and world-famous cuisine
                        </p>
                    </div>
                    <Button asChild variant="outline" className="gap-2 self-start md:self-auto">
                        <Link href="/tourist">
                            View All Destinations
                            <ArrowRight className="h-4 w-4" />
                        </Link>
                    </Button>
                </div>

                <div className="grid gap-6 md:grid-cols-2">
                    {highlights.map((spot) => (
                        <Link key={spot.title} href="/tourist">
                            <Card className="group h-full border-border transition-all hover:border-primary/30 hover:shadow-lg cursor-pointer overflow-hidden">
                                <CardContent className="p-0">
                                    <div className="flex h-full">
                                        <div className="flex w-24 items-center justify-center bg-primary/5 shrink-0">
                                            <spot.icon className="h-10 w-10 text-primary" />
                                        </div>
                                        <div className="flex-1 p-5">
                                            <div className="flex items-start justify-between gap-2">
                                                <div>
                                                    <Badge variant="secondary" className="mb-2 text-xs">
                                                        {spot.tag}
                                                    </Badge>
                                                    <h4 className="font-semibold text-card-foreground group-hover:text-primary transition-colors">
                                                        {spot.title}
                                                    </h4>
                                                </div>
                                                <div className="flex items-center gap-1 text-accent">
                                                    <Star className="h-4 w-4 fill-accent" />
                                                    <span className="text-sm font-medium">{spot.rating}</span>
                                                </div>
                                            </div>

                                            <p className="mt-2 text-sm text-muted-foreground leading-relaxed line-clamp-2">
                                                {spot.description}
                                            </p>

                                            <div className="mt-3 flex items-center gap-4 text-xs text-muted-foreground">
                                                <span className="flex items-center gap-1">
                                                    <MapPin className="h-3 w-3" />
                                                    {spot.location}
                                                </span>
                                                <span className="flex items-center gap-1">
                                                    <Clock className="h-3 w-3" />
                                                    {spot.timing}
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    )
}
