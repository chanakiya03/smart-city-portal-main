import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { AuthorityDashboard } from "@/components/authority-dashboard"

export const metadata = {
    title: "Authority Dashboard - Smart City TN",
    description: "City administration dashboard for monitoring complaints, analytics, and resource management",
}

export default function AuthorityPage() {
    return (
        <div className="flex min-h-screen flex-col">
            <Header />
            <main className="flex-1">
                <AuthorityDashboard />
            </main>
            <Footer />
        </div>
    )
}
