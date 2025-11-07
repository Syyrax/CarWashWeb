import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Premium Car Wash - Luxury Mobile Car Detailing Service',
  description: 'Premium mobile car wash service. Professional car detailing experience delivered to your doorstep. Interior and exterior detailed cleaning services.',
  keywords: 'car wash, premium car wash, mobile car wash, car detailing, luxury car service',
  openGraph: {
    title: 'Premium Car Wash',
    description: 'Premium car detailing experience delivered to your doorstep',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="font-poppins bg-premium-dark text-white">
        {children}
      </body>
    </html>
  )
}
