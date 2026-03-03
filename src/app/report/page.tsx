import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ReportIssueForm } from "@/components/report-issue-form"

export const metadata = {
    title: "Report Issue - Smart City TN",
    description: "Report civic issues like potholes, water supply, garbage, streetlights in Tamil Nadu",
}

export default function ReportIssuePage() {
    return (
        <div className="flex min-h-screen flex-col">
            <Header />
            <main className="flex-1">
                <ReportIssueForm />
            </main>
            <Footer />
        </div>
    )
}
