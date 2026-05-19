import type { Metadata } from "next"
import localFont from "next/font/local"
import "./globals.css"

const thmanyahDisplay = localFont({
  src: "../../woff2/thmanyahserifdisplay-Bold.woff2",
  variable: "--font-thmanyah",
  display: "swap",
})

export const metadata: Metadata = {
  title: "بكسل — قريباً",
  description:
    "من الفكرة إلى منتج جاهز للإطلاق. نبني حلولاً رقمية تنمو معك — ذكاء اصطناعي، مواقع، ومنصات برمجية.",
  icons: {
    icon: [{ url: "/favicon.ico", sizes: "any" }],
    shortcut: "/favicon.ico",
    apple: "/favicon.ico",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="ar" dir="rtl" className={`${thmanyahDisplay.variable} h-full antialiased`}>
      <body className="min-h-full font-thmanyah">{children}</body>
    </html>
  )
}
