import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { HeroSection } from "@/components/hero-section"
import { ServicesGrid } from "@/components/service-grid"
import { LiveCityStats } from "@/components/live-city-stats"
import { TourismHighlights } from "@/components/tourism-highlights"
import { EmergencyBanner } from "@/components/emergency-banner"

export default function HomePage() {
    return (
        <div className="flex min-h-screen flex-col">
            <Header />
            <main className="flex-1">
                <HeroSection />
                <ServicesGrid />
                <LiveCityStats />
                <TourismHighlights />
                <EmergencyBanner />
            </main>
            <Footer />
        </div>
    )
}
