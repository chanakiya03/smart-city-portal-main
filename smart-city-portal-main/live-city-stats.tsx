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

const aqiZones = [
  { zone: "T. Nagar", aqi: 78, status: "Moderate" },
  { zone: "Anna Nagar", aqi: 52, status: "Good" },
  { zone: "Adyar", aqi: 45, status: "Good" },
  { zone: "Tambaram", aqi: 95, status: "Moderate" },
  { zone: "Guindy", aqi: 110, status: "Unhealthy" },
]

function getAqiBadge(aqi: number) {
  if (aqi <= 50) return "bg-success text-success-foreground"
  if (aqi <= 100) return "bg-warning text-warning-foreground"
  return "bg-destructive text-destructive"
}

export function LiveCityStats() {
  const [time, setTime] = useState("")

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
    updateTime()
    const interval = setInterval(updateTime, 1000)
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
              <p className="text-3xl font-bold text-card-foreground">32°C</p>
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
              <p className="text-3xl font-bold text-card-foreground">72%</p>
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
              <p className="text-3xl font-bold text-card-foreground">14 km/h</p>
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
              <p className="text-3xl font-bold text-card-foreground">2.4 mm</p>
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
              {aqiZones.map((zone) => (
                <div key={zone.zone} className="flex items-center gap-4">
                  <span className="w-28 text-sm font-medium text-card-foreground shrink-0">{zone.zone}</span>
                  <div className="flex-1">
                    <Progress value={Math.min(zone.aqi, 150) / 1.5} className="h-2" />
                  </div>
                  <span className="text-sm font-mono text-card-foreground w-10 text-right">{zone.aqi}</span>
                  <Badge className={`text-xs shrink-0 ${getAqiBadge(zone.aqi)}`}>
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
