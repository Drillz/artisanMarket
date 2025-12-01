import ServicesClient from './ServicesClient'

export const metadata = {
    title: 'Browse Services | Artisan Marketplace',
    description: 'Explore thousands of freelance services in Graphics, Programming, Writing, and more.',
    openGraph: {
        title: 'Browse Services | Artisan Marketplace',
        description: 'Find the perfect freelance service for your project.',
    }
}

export default function ServicesPage() {
    return <ServicesClient />
}
