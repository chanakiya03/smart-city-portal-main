"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
    MapPin,
    Clock,
    Star,
    Phone,
    Bus,
    Train,
    Car,
    Landmark,
    Mountain,
    Waves,
    UtensilsCrossed,
    Shield,
    Stethoscope,
    Flame,
    Search,
    Globe,
    Languages,
    IndianRupee,
    Info,
    Navigation,
    Calendar,
    Ticket,
} from "lucide-react"

const defaultDestinations = [
    {
        title: "Meenakshi Amman Temple",
        location: "Madurai",
        type: "Heritage Temple",
        rating: 4.8,
        timing: "5:00 AM - 12:30 PM, 4:00 PM - 9:30 PM",
        entry: "Free (Special darshan: Rs. 50)",
        description: "A historic Hindu temple with stunning Dravidian architecture. Features 14 towering gopurams adorned with thousands of colorful sculptures of deities, mythical animals, and monsters.",
        icon: Landmark,
        tag: "UNESCO Tentative",
        bestTime: "Oct - Mar",
        nearestStation: "Madurai Junction",
    },
    {
        title: "Marina Beach",
        location: "Chennai",
        type: "Beach",
        rating: 4.5,
        timing: "Open 24 hours",
        entry: "Free",
        description: "The second longest urban beach in the world stretching 13 km along the Bay of Bengal. Popular for morning walks, evening food stalls, and iconic lighthouse views.",
        icon: Waves,
        tag: "Most Popular",
        bestTime: "Nov - Feb",
        nearestStation: "Chennai Beach",
    },
    {
        title: "Ooty (Udhagamandalam)",
        location: "Nilgiris",
        type: "Hill Station",
        rating: 4.7,
        timing: "Year-round",
        entry: "Varies by attraction",
        description: "The Queen of Hill Stations in the Nilgiri Mountains. Famous for tea gardens, botanical garden, Ooty Lake, Doddabetta Peak, and the UNESCO heritage toy train ride.",
        icon: Mountain,
        tag: "Hill Station",
        bestTime: "Oct - Jun",
        nearestStation: "Mettupalayam",
    },
    {
        title: "Brihadeeswara Temple",
        location: "Thanjavur",
        type: "UNESCO World Heritage",
        rating: 4.9,
        timing: "6:00 AM - 12:30 PM, 4:00 PM - 8:30 PM",
        entry: "Free",
        description: "A UNESCO World Heritage Site built by Raja Raja Chola I in 1010 AD. The vimana tower rises to 66m and the Nandi statue is carved from a single rock.",
        icon: Landmark,
        tag: "UNESCO Heritage",
        bestTime: "Oct - Mar",
        nearestStation: "Thanjavur Junction",
    },
    {
        title: "Rameswaram Temple",
        location: "Rameswaram",
        type: "Pilgrimage",
        rating: 4.8,
        timing: "5:00 AM - 1:00 PM, 3:00 PM - 9:00 PM",
        entry: "Free",
        description: "One of the holiest Hindu temples located on Pamban Island. Famous for its magnificent corridors with 1,212 pillars and 22 sacred wells (theerthams).",
        icon: Landmark,
        tag: "Sacred",
        bestTime: "Oct - Apr",
        nearestStation: "Rameswaram",
    },
    {
        title: "Chettinad Heritage Walk",
        location: "Karaikudi, Sivaganga",
        type: "Cultural Heritage",
        rating: 4.6,
        timing: "8:00 AM - 6:00 PM",
        entry: "Guided tour: Rs. 500",
        description: "Explore the ornate mansions of the Chettiar community, famous for their unique architecture using materials from around the world. Don't miss the legendary Chettinad cuisine.",
        icon: UtensilsCrossed,
        tag: "Food Trail",
        bestTime: "Oct - Mar",
        nearestStation: "Karaikudi Junction",
    },
]

const transportInfo = [
    {
        mode: "Bus (TNSTC/SETC)",
        icon: Bus,
        details: "State-run buses connect all major cities and towns. Volvo AC buses available on major routes.",
        booking: "tnstc.in",
        url: "https://www.tnstc.in/OTRSOnline/",
        tip: "Book SETC buses for long-distance AC travel. Local city buses run every 10-15 mins.",
    },
    {
        mode: "Train (Southern Railway)",
        icon: Train,
        details: "Chennai is the hub. Direct trains to Madurai, Coimbatore, Trichy, Thanjavur, and more.",
        booking: "ixigo.com (IRCTC)",
        url: "https://www.ixigo.com/trains?utm_source=bing&utm_medium=paid_search_bing_trains&utm_campaign=train_search_desktop_bing&msclkid=dd9a3a62470d1c80764b53c7e18181dc&utm_term=irctc%20online%20reservation&utm_content=Ad%20group%201",
        tip: "Book Tatkal tickets at 10 AM (AC) or 11 AM (Sleeper) one day in advance.",
    },
    {
        mode: "Auto / Taxi",
        icon: Car,
        details: "Auto-rickshaws are common in all cities. App-based cabs (Ola, Uber) available in major cities.",
        booking: "Rapido / Ola / Uber",
        url: "https://rapido.bike/Home",
        tip: "Always insist on meter fare for autos. Pre-paid auto stands available at stations.",
    },
]

const safetyTips = [
    "Keep copies of your ID (Aadhaar/Passport) separately from originals",
    "Use only registered taxis and pre-paid autos from stations",
    "Carry adequate water, especially during April-June summer months",
    "Temple dress code: Cover shoulders and knees. Remove footwear before entering.",
    "Beware of unofficial guides at tourist spots. Use government-approved guides.",
    "Tamil Nadu prohibits plastic bags. Carry cloth/jute bags for shopping.",
    "Drinking water: Stick to bottled/filtered water. Avoid street ice.",
    "Keep emergency numbers saved: Police 100, Ambulance 108, Tourist Helpline 1363",
]

const phrases = [
    { english: "Hello / Greetings", tamil: "Vanakkam", pronunciation: "Va-na-kkam" },
    { english: "Thank you", tamil: "Nandri", pronunciation: "Nan-dri" },
    { english: "How much?", tamil: "Evvalavu?", pronunciation: "Ev-va-la-vu" },
    { english: "Where is...?", tamil: "...engey irukku?", pronunciation: "en-gey i-ru-kku" },
    { english: "Water", tamil: "Thanneer", pronunciation: "Tha-neer" },
    { english: "Food", tamil: "Saappaadu", pronunciation: "Saap-paa-du" },
    { english: "Help", tamil: "Udavi", pronunciation: "U-da-vi" },
    { english: "Yes / No", tamil: "Aamam / Illai", pronunciation: "Aa-mam / Il-lai" },
]

export function TouristGuide() {
    const [search, setSearch] = useState("")
    const [fetchedDestinations, setFetchedDestinations] = useState<any[]>([])

    useEffect(() => {
        const fetchTourism = async () => {
            try {
                const res = await fetch('http://localhost:8000/api/tourism-sites/')
                if (res.ok) {
                    const data = await res.json()
                    // If we have API data, format it to match our UI
                    if (data && data.length > 0) {
                        const formatted = data.map((d: any) => ({
                            title: d.name,
                            location: d.location,
                            type: d.category,
                            rating: d.rating,
                            timing: "5:00 AM - 9:00 PM", // Default timing as it's not in the simple model
                            entry: "Free", // Default entry
                            description: d.description,
                            icon: Landmark, // Default icon
                            tag: d.best_season,
                            bestTime: d.best_season,
                            nearestStation: `${d.location} Station`, // Guessed station
                        }))
                        setFetchedDestinations(formatted)
                    }
                }
            } catch (e) {
                console.error("Failed to fetch tourism sites", e)
            }
        }
        fetchTourism()
    }, [])

    const activeDestinations = fetchedDestinations.length > 0 ? fetchedDestinations : defaultDestinations

    const filteredDestinations = activeDestinations.filter(
        (d) =>
            d.title.toLowerCase().includes(search.toLowerCase()) ||
            d.location.toLowerCase().includes(search.toLowerCase()) ||
            d.type.toLowerCase().includes(search.toLowerCase())
    )

    return (
        <div className="bg-background">
            {/* Hero */}
            <div className="bg-primary py-10 px-4">
                <div className="mx-auto max-w-7xl">
                    <div className="flex items-center gap-2 mb-2 text-primary-foreground/70 text-sm">
                        <Globe className="h-4 w-4" />
                        <span>Welcome to Tamil Nadu</span>
                    </div>
                    <h2 className="text-3xl font-bold text-primary-foreground md:text-4xl text-balance">
                        Tourist Guide
                    </h2>
                    <p className="mt-2 text-primary-foreground/80 max-w-xl">
                        Explore the land of temples, culture, and cuisine. Everything you need for a safe and memorable visit.
                    </p>
                </div>
            </div>

            <div className="mx-auto max-w-7xl px-4 py-8">
                <Tabs defaultValue="destinations" className="w-full">
                    <TabsList className="mb-6 w-full justify-start bg-secondary overflow-x-auto">
                        <TabsTrigger value="destinations">Destinations</TabsTrigger>
                        <TabsTrigger value="transport">Transport</TabsTrigger>
                        <TabsTrigger value="safety">Safety & Tips</TabsTrigger>
                        <TabsTrigger value="language">Tamil Phrases</TabsTrigger>
                    </TabsList>

                    <TabsContent value="destinations">
                        <div className="mb-6 relative max-w-md">
                            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                            <Input
                                placeholder="Search temples, beaches, hill stations..."
                                className="pl-10"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                            />
                        </div>

                        <div className="grid gap-6 lg:grid-cols-2">
                            {filteredDestinations.map((dest) => (
                                <Card key={dest.title} className="border-border bg-card overflow-hidden hover:border-primary/20 transition-colors">
                                    <CardContent className="p-0">
                                        <div className="flex h-full">
                                            <div className="flex w-20 items-center justify-center bg-primary/5 shrink-0">
                                                {dest.icon ? <dest.icon className="h-8 w-8 text-primary" /> : <Landmark className="h-8 w-8 text-primary" />}
                                            </div>
                                            <div className="flex-1 p-5">
                                                <div className="flex items-start justify-between gap-2">
                                                    <div>
                                                        <Badge variant="secondary" className="mb-2 text-xs">
                                                            {dest.tag}
                                                        </Badge>
                                                        <h4 className="font-semibold text-card-foreground text-lg">
                                                            {dest.title}
                                                        </h4>
                                                    </div>
                                                    <div className="flex items-center gap-1 text-accent shrink-0">
                                                        <Star className="h-4 w-4 fill-accent" />
                                                        <span className="text-sm font-medium">{dest.rating}</span>
                                                    </div>
                                                </div>

                                                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                                                    {dest.description}
                                                </p>

                                                <div className="mt-4 grid gap-2 grid-cols-2 text-xs text-muted-foreground">
                                                    <span className="flex items-center gap-1">
                                                        <MapPin className="h-3 w-3 text-primary" />
                                                        {dest.location}
                                                    </span>
                                                    <span className="flex items-center gap-1">
                                                        <Clock className="h-3 w-3 text-primary" />
                                                        {dest.timing}
                                                    </span>
                                                    <span className="flex items-center gap-1">
                                                        <Ticket className="h-3 w-3 text-primary" />
                                                        {dest.entry}
                                                    </span>
                                                    <span className="flex items-center gap-1">
                                                        <Calendar className="h-3 w-3 text-primary" />
                                                        Best: {dest.bestTime}
                                                    </span>
                                                    <span className="flex items-center gap-1 col-span-2">
                                                        <Train className="h-3 w-3 text-primary" />
                                                        Nearest: {dest.nearestStation}
                                                    </span>
                                                </div>

                                                <Button variant="outline" size="sm" className="mt-4 gap-2" asChild>
                                                    <a
                                                        href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${dest.title}, ${dest.location}`)}`}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                    >
                                                        <Navigation className="h-3 w-3" />
                                                        Get Directions
                                                    </a>
                                                </Button>
                                            </div>
                                        </div>
                                    </CardContent>
                                </Card>
                            ))}
                        </div>
                    </TabsContent>

                    <TabsContent value="transport">
                        <div className="flex flex-col gap-6">
                            {transportInfo.map((t) => (
                                <Card key={t.mode} className="border-border bg-card">
                                    <CardContent className="flex items-start gap-4 p-6">
                                        <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 shrink-0">
                                            <t.icon className="h-6 w-6 text-primary" />
                                        </div>
                                        <div className="flex-1">
                                            <h4 className="font-semibold text-card-foreground text-lg">{t.mode}</h4>
                                            <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                                                {t.details}
                                            </p>
                                            <div className="mt-3 flex flex-col gap-2">
                                                <div className="flex items-center gap-2 text-sm">
                                                    <Globe className="h-4 w-4 text-primary" />
                                                    <span className="text-card-foreground">Booking: </span>
                                                    {t.url ? (
                                                        <a href={t.url} target="_blank" rel="noopener noreferrer" className="font-medium text-primary hover:underline">
                                                            {t.booking}
                                                        </a>
                                                    ) : (
                                                        <span className="font-medium text-primary">{t.booking}</span>
                                                    )}
                                                </div>
                                                <div className="flex items-start gap-2 text-sm">
                                                    <Info className="h-4 w-4 text-accent mt-0.5" />
                                                    <span className="text-muted-foreground">{t.tip}</span>
                                                </div>
                                            </div>
                                        </div>
                                    </CardContent>
                                </Card>
                            ))}

                            <Card className="border-border bg-card">
                                <CardHeader>
                                    <CardTitle className="text-card-foreground">Important Transport Numbers</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <div className="grid gap-4 grid-cols-2 sm:grid-cols-4">
                                        {[
                                            { label: "Railway Enquiry", number: "139" },
                                            { label: "Airport Info", number: "044-2256 0551" },
                                            { label: "TNSTC Helpline", number: "1800-599-0001" },
                                            { label: "Tourist Helpline", number: "1363" },
                                        ].map((item) => (
                                            <div key={item.label} className="rounded-lg bg-secondary p-3 text-center">
                                                <p className="text-xs text-muted-foreground">{item.label}</p>
                                                <p className="mt-1 font-mono font-bold text-primary text-sm">{item.number}</p>
                                            </div>
                                        ))}
                                    </div>
                                </CardContent>
                            </Card>
                        </div>
                    </TabsContent>

                    <TabsContent value="safety">
                        <div className="grid gap-6 lg:grid-cols-2">
                            <Card className="border-border bg-card">
                                <CardHeader>
                                    <CardTitle className="flex items-center gap-2 text-card-foreground">
                                        <Shield className="h-5 w-5 text-primary" />
                                        Safety Tips for Visitors
                                    </CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <ul className="flex flex-col gap-3">
                                        {safetyTips.map((tip, i) => (
                                            <li key={i} className="flex items-start gap-3 text-sm text-card-foreground">
                                                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10 text-primary text-xs font-bold shrink-0">
                                                    {i + 1}
                                                </span>
                                                <span className="leading-relaxed text-muted-foreground">{tip}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </CardContent>
                            </Card>

                            <div className="flex flex-col gap-6">
                                <Card className="border-border bg-card">
                                    <CardHeader>
                                        <CardTitle className="flex items-center gap-2 text-card-foreground">
                                            <Phone className="h-5 w-5 text-primary" />
                                            Emergency Contacts
                                        </CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                        <div className="flex flex-col gap-3">
                                            {[
                                                { label: "Unified Emergency", number: "112", icon: Phone },
                                                { label: "Police", number: "100", icon: Shield },
                                                { label: "Ambulance", number: "108", icon: Stethoscope },
                                                { label: "Fire Service", number: "101", icon: Flame },
                                                { label: "Tourist Police", number: "044-2860 1903", icon: Globe },
                                                { label: "Foreigner Regional Registration", number: "044-2345 4970", icon: Globe },
                                            ].map((item) => (
                                                <div key={item.label} className="flex items-center justify-between rounded-lg bg-secondary p-3">
                                                    <span className="flex items-center gap-2 text-sm text-secondary-foreground">
                                                        <item.icon className="h-4 w-4 text-primary" />
                                                        {item.label}
                                                    </span>
                                                    <Button variant="outline" size="sm" asChild className="font-mono">
                                                        <a href={`tel:${item.number}`}>{item.number}</a>
                                                    </Button>
                                                </div>
                                            ))}
                                        </div>
                                    </CardContent>
                                </Card>

                                <Card className="border-border bg-card">
                                    <CardHeader>
                                        <CardTitle className="flex items-center gap-2 text-card-foreground">
                                            <IndianRupee className="h-5 w-5 text-primary" />
                                            Money Tips
                                        </CardTitle>
                                    </CardHeader>
                                    <CardContent className="text-sm text-muted-foreground leading-relaxed">
                                        <ul className="flex flex-col gap-2">
                                            <li>UPI payments (Google Pay, PhonePe) accepted almost everywhere</li>
                                            <li>ATMs available in all towns. SBI and Indian Bank have widest coverage</li>
                                            <li>Auto/taxi drivers may not have change. Keep small notes (Rs. 10, 20, 50)</li>
                                            <li>Temple offerings usually cost Rs. 20-100. Photography often restricted inside</li>
                                        </ul>
                                    </CardContent>
                                </Card>
                            </div>
                        </div>
                    </TabsContent>

                    <TabsContent value="language">
                        <div className="mb-6 flex items-start gap-3 rounded-lg bg-primary/5 border border-primary/10 p-4">
                            <Languages className="h-5 w-5 text-primary mt-0.5 shrink-0" />
                            <div className="text-sm">
                                <p className="font-medium text-foreground">Tamil is the official language</p>
                                <p className="mt-1 text-muted-foreground">
                                    English is widely understood in cities. Learning a few Tamil phrases will
                                    earn you warm smiles and better experiences.
                                </p>
                            </div>
                        </div>

                        <div className="grid gap-3 sm:grid-cols-2">
                            {phrases.map((phrase) => (
                                <Card key={phrase.english} className="border-border bg-card">
                                    <CardContent className="p-4">
                                        <div className="flex items-center justify-between">
                                            <div>
                                                <p className="text-sm text-muted-foreground">{phrase.english}</p>
                                                <p className="text-lg font-bold text-card-foreground mt-1">{phrase.tamil}</p>
                                            </div>
                                            <div className="text-right">
                                                <p className="text-xs text-muted-foreground">Pronunciation</p>
                                                <p className="text-sm font-mono text-primary mt-1">{phrase.pronunciation}</p>
                                            </div>
                                        </div>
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
