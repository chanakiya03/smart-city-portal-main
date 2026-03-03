import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { CitizenDashboard } from "@/components/citizen-dashboard"

export const metadata = {
    title: "Citizen Portal - Smart City TN",
    description: "Report civic issues, track complaints, access municipal services in Tamil Nadu",
}

export default function CitizenPage() {
    return (
        <div className="flex min-h-screen flex-col">
            <Header />
            <main className="flex-1">
                <CitizenDashboard />
            </main>
            <Footer />
        </div>
    )
}
