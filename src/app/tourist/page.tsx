import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { TouristGuide } from "@/components/tourist-guide"

export const metadata = {
    title: "Tourist Guide - Smart City TN",
    description: "Explore Tamil Nadu heritage sites, temples, hill stations, beaches. Transport info, safety tips, and emergency contacts.",
}

export default function TouristPage() {
    return (
        <div className="flex min-h-screen flex-col">
            <Header />
            <main className="flex-1">
                <TouristGuide />
            </main>
            <Footer />
        </div>
    )
}
