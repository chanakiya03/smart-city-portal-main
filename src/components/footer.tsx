import Link from "next/link"
import { Building2, Phone, Mail, MapPin } from "lucide-react"

export function Footer() {
    return (
        <footer className="border-t border-border bg-card">
            <div className="mx-auto max-w-7xl px-4 py-12">
                <div className="grid gap-8 md:grid-cols-4">
                    <div>
                        <div className="flex items-center gap-3 mb-4">
                            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
                                <Building2 className="h-6 w-6 text-primary-foreground" />
                            </div>
                            <div>
                                <h3 className="font-bold text-foreground">Smart City TN</h3>
                                <p className="text-xs text-muted-foreground">Smart City Portal</p>
                            </div>
                        </div>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                            Empowering Tamil Nadu cities with smart governance, seamless citizen services, and
                            world-class tourist experiences.
                        </p>
                    </div>

                    <div>
                        <h4 className="font-semibold text-foreground mb-4">Citizen Services</h4>
                        <ul className="flex flex-col gap-2 text-sm text-muted-foreground">
                            <li><Link href="/citizen/report" className="hover:text-primary transition-colors">Report Issue</Link></li>
                            <li><Link href="/citizen" className="hover:text-primary transition-colors">Track Complaints</Link></li>
                            <li><Link href="/citizen" className="hover:text-primary transition-colors">Public Services</Link></li>
                            <li><Link href="/citizen" className="hover:text-primary transition-colors">Ward Information</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-semibold text-foreground mb-4">Tourism</h4>
                        <ul className="flex flex-col gap-2 text-sm text-muted-foreground">
                            <li><Link href="/tourist" className="hover:text-primary transition-colors">Heritage Sites</Link></li>
                            <li><Link href="/tourist" className="hover:text-primary transition-colors">Temple Guide</Link></li>
                            <li><Link href="/tourist" className="hover:text-primary transition-colors">Local Transport</Link></li>
                            <li><Link href="/tourist" className="hover:text-primary transition-colors">Safety Info</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-semibold text-foreground mb-4">Contact</h4>
                        <ul className="flex flex-col gap-3 text-sm text-muted-foreground">
                            <li className="flex items-center gap-2">
                                <Phone className="h-4 w-4 text-primary" />
                                <span>Emergency: 112</span>
                            </li>
                            <li className="flex items-center gap-2">
                                <Mail className="h-4 w-4 text-primary" />
                                <span>help@smartcity-tn.gov.in</span>
                            </li>
                            <li className="flex items-start gap-2">
                                <MapPin className="h-4 w-4 text-primary mt-0.5" />
                                <span>Smart City Mission Office, Chennai, Tamil Nadu 600001</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="mt-8 border-t border-border pt-8 flex flex-col gap-2 md:flex-row md:items-center md:justify-between text-sm text-muted-foreground">
                    <p>Government of Tamil Nadu. All rights reserved.</p>
                    <div className="flex gap-4">
                        <Link href="#" className="hover:text-primary transition-colors">Privacy Policy</Link>
                        <Link href="#" className="hover:text-primary transition-colors">Terms of Service</Link>
                        <Link href="#" className="hover:text-primary transition-colors">Accessibility</Link>
                    </div>
                </div>
            </div>
        </footer>
    )
}
