import './globals.css'
import Navbar from '@/components/Navbar'
import CategoryNav from '@/components/CategoryNav'
import { AuthProvider } from '@/context/AuthContext'
import { ServiceProvider } from '@/context/ServiceContext'
import { OrderProvider } from '@/context/OrderContext'
import { ProfileProvider } from '@/context/ProfileContext'
import { ReviewProvider } from '@/context/ReviewContext'
import { MessageProvider } from '@/context/MessageContext'
import { Suspense } from 'react'

export const metadata = {
  title: {
    default: 'Artisan Marketplace | Find Skilled Professionals',
    template: '%s | Artisan Marketplace'
  },
  description: 'Connect with top-rated freelancers for your business needs. From design to development, find the perfect talent on Artisan Marketplace.',
  keywords: ['freelance', 'marketplace', 'services', 'professionals', 'hiring', 'gigs'],
  authors: [{ name: 'Artisan Team' }],
  creator: 'Artisan Marketplace',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000',
    title: 'Artisan Marketplace | Find Skilled Professionals',
    description: 'Connect with top-rated freelancers for your business needs.',
    siteName: 'Artisan Marketplace',
    images: [
      {
        url: '/og-image.jpg', // You'll need to add this image to public/
        width: 1200,
        height: 630,
        alt: 'Artisan Marketplace - Find the perfect freelance services',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Artisan Marketplace | Find Skilled Professionals',
    description: 'Connect with top-rated freelancers for your business needs.',
    images: ['/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <AuthProvider>
          <ServiceProvider>
            <OrderProvider>
              <ProfileProvider>
                <ReviewProvider>
                  <MessageProvider>
                    <Navbar />
                    <Suspense fallback={<div style={{ height: '50px', background: 'white', borderBottom: '1px solid #e2e8f0' }}></div>}>
                      <CategoryNav />
                    </Suspense>
                    {children}
                  </MessageProvider>
                </ReviewProvider>
              </ProfileProvider>
            </OrderProvider>
          </ServiceProvider>
        </AuthProvider>
      </body>
    </html>
  )
}
