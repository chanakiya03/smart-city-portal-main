import type { Metadata, Viewport } from 'next'
import { Inter, Space_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const _inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const _spaceMono = Space_Mono({ weight: ["400", "700"], subsets: ["latin"], variable: "--font-space-mono" });

export const metadata: Metadata = {
    title: 'Smart City TN - Tamil Nadu Smart City Portal',
    description: 'Tamil Nadu Smart City Portal for Citizens, Tourists & Authorities. Report civic issues, explore heritage sites, monitor city infrastructure.',
    generator: 'v0.app',
    keywords: ['smart city', 'tamil nadu', 'civic services', 'tourism', 'city management'],
    icons: {
        icon: [
            {
                url: '/icon-light-32x32.png',
                media: '(prefers-color-scheme: light)',
            },
            {
                url: '/icon-dark-32x32.png',
                media: '(prefers-color-scheme: dark)',
            },
            {
                url: '/icon.svg',
                type: 'image/svg+xml',
            },
        ],
        apple: '/apple-icon.png',
    },
}

export const viewport: Viewport = {
    themeColor: '#1e40af',
    width: 'device-width',
    initialScale: 1,
}

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode
}>) {
    return (
        <html lang="en">
            <body className={`${_inter.variable} ${_spaceMono.variable} font-sans antialiased`}>
                {children}
                <Analytics />
            </body>
        </html>
    )
}
