import type { Metadata } from 'next'
import { ThemeProvider } from '@/components/providers/ThemeProvider'
import './globals.css'

export const metadata: Metadata = {
  title: 'Air Dosa - Drone Delivery Revolution',
  description: 'Experience the future of food delivery with drone technology. Fast, eco-friendly, and delicious dosa delivery at your doorstep.',
  keywords: 'drone delivery, dosa, fast food, eco-friendly',
  viewport: 'width=device-width, initial-scale=1',
  openGraph: {
    title: 'Air Dosa - Drone Delivery Revolution',
    description: 'Experience the future of food delivery with drone technology.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="icon" href="data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><text y=%22.9em%22 font-size=%2290%22>🚁</text></svg>" />
      </head>
      <body>
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
