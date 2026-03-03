"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import {
    Thermometer,
    Wind,
    Droplets,
    Eye,
    CloudRain,
    Activity,
} from "lucide-react"

const defaultAqiZones = [
    { name: "T. Nagar", aqi_value: 78, status: "Moderate" },
    { name: "Anna Nagar", aqi_value: 52, status: "Good" },
    { name: "Adyar", aqi_value: 45, status: "Good" },
    { name: "Tambaram", aqi_value: 95, status: "Moderate" },
    { name: "Guindy", aqi_value: 110, status: "Unhealthy" },
]

function getAqiBadge(aqi: number) {
    if (aqi <= 50) return "bg-success text-success-foreground"
    if (aqi <= 100) return "bg-warning text-warning-foreground"
    return "bg-destructive text-destructive"
}

export function LiveCityStats() {
    const [time, setTime] = useState("")
    const [weather, setWeather] = useState({
        temperature: "32°C", humidity: "72%", wind_speed: "14 km/h", rainfall: "2.4 mm"
    })
    const [zones, setZones] = useState(defaultAqiZones)

    useEffect(() => {
        const updateTime = () => {
            setTime(
                new Date().toLocaleString("en-IN", {
                    timeZone: "Asia/Kolkata",
                    hour: "2-digit",
                    minute: "2-digit",
                    second: "2-digit",
                    hour12: true,
                })
            )
        }
        const fetchStats = async () => {
            try {
                // Fetch Weather
                const weatherRes = await fetch('http://localhost:8000/api/city-stats/')
                if (weatherRes.ok) {
                    const wData = await weatherRes.json()
                    if (wData.length > 0) setWeather(wData[0])
                }

                // Fetch AQI
                const aqiRes = await fetch('http://localhost:8000/api/aqi-zones/')
                if (aqiRes.ok) {
                    const aqiData = await aqiRes.json()
                    if (aqiData.length > 0) setZones(aqiData)
                }
            } catch (e) { console.error("API error", e) }
        }

        updateTime()
        fetchStats()
        const interval = setInterval(() => {
            updateTime()
            fetchStats()
        }, 10000)
        return () => clearInterval(interval)
    }, [])

    return (
        <section className="py-16 bg-secondary">
            <div className="mx-auto max-w-7xl px-4">
                <div className="mb-10 flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
                    <div>
                        <h3 className="text-3xl font-bold text-foreground text-balance">Live City Pulse</h3>
                        <p className="mt-2 text-muted-foreground">
                            Real-time weather, air quality, and infrastructure status
                        </p>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <span className="h-2 w-2 rounded-full bg-success animate-pulse" />
                        IST {time}
                    </div>
                </div>

                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                    <Card className="border-border bg-card">
                        <CardHeader className="pb-2">
                            <CardTitle className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
                                <Thermometer className="h-4 w-4" />
                                Temperature
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-3xl font-bold text-card-foreground">{weather.temperature}</p>
                            <p className="text-sm text-muted-foreground">Feels like 36°C</p>
                        </CardContent>
                    </Card>

                    <Card className="border-border bg-card">
                        <CardHeader className="pb-2">
                            <CardTitle className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
                                <Droplets className="h-4 w-4" />
                                Humidity
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-3xl font-bold text-card-foreground">{weather.humidity}</p>
                            <p className="text-sm text-muted-foreground">High moisture</p>
                        </CardContent>
                    </Card>

                    <Card className="border-border bg-card">
                        <CardHeader className="pb-2">
                            <CardTitle className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
                                <Wind className="h-4 w-4" />
                                Wind Speed
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-3xl font-bold text-card-foreground">{weather.wind_speed}</p>
                            <p className="text-sm text-muted-foreground">South-East</p>
                        </CardContent>
                    </Card>

                    <Card className="border-border bg-card">
                        <CardHeader className="pb-2">
                            <CardTitle className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
                                <CloudRain className="h-4 w-4" />
                                Rainfall
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-3xl font-bold text-card-foreground">{weather.rainfall}</p>
                            <p className="text-sm text-muted-foreground">Last 24 hours</p>
                        </CardContent>
                    </Card>
                </div>

                <Card className="mt-6 border-border bg-card">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2 text-foreground">
                            <Activity className="h-5 w-5 text-primary" />
                            Air Quality Index (AQI) by Zone
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="flex flex-col gap-4">
                            {zones.map((zone) => (
                                <div key={zone.name} className="flex items-center gap-4">
                                    <span className="w-28 text-sm font-medium text-card-foreground shrink-0">{zone.name}</span>
                                    <div className="flex-1">
                                        <Progress value={Math.min(zone.aqi_value, 150) / 1.5} className="h-2" />
                                    </div>
                                    <span className="text-sm font-mono text-card-foreground w-10 text-right">{zone.aqi_value}</span>
                                    <Badge className={`text-xs shrink-0 ${getAqiBadge(zone.aqi_value)}`}>
                                        {zone.status}
                                    </Badge>
                                </div>
                            ))}
                        </div>
                        <div className="mt-4 flex items-center gap-4 text-xs text-muted-foreground">
                            <div className="flex items-center gap-1">
                                <Eye className="h-3 w-3" />
                                Source: TN Pollution Control Board
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </section>
    )
}
