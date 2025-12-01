import ServiceClient from './ServiceClient'

export const metadata = {
    title: 'Service Details | Artisan Marketplace',
    description: 'View service details, pricing packages, and seller information.',
}

export default function ServicePage() {
    return <ServiceClient />
}
