'use client'

import { useParams } from 'next/navigation'
import { useService } from '@/context/ServiceContext'
import { useOrder } from '@/context/OrderContext'
import ServiceCard from '@/components/ServiceCard'
import styles from './page.module.css'

export default function ProfilePage() {
    const params = useParams()
    const userId = params.id
    const { getServicesBySeller } = useService()
    const { getOrdersBySeller } = useOrder()

    // Get user's services
    const userServices = getServicesBySeller(userId)
    const userOrders = getOrdersBySeller(userId)

    // Calculate stats
    const completedOrders = userOrders.filter(o => o.status === 'Completed')
    const totalEarnings = completedOrders.reduce((acc, order) => acc + order.price, 0)
    const avgRating = 4.8 // Mock rating for now

    // Get user info from first service or mock data
    const userName = userServices[0]?.sellerName || 'User'
    const memberSince = new Date(2024, 0, 1) // Mock date

    return (
        <main className={styles.main}>
            <div className="container">
                <div className={styles.profileHeader}>
                    <div className={styles.avatar}>
                        {userName[0]}
                    </div>
                    <div className={styles.userInfo}>
                        <h1 className={styles.userName}>{userName}</h1>
                        <div className={styles.stats}>
                            <div className={styles.stat}>
                                <span className={styles.statValue}>⭐ {avgRating}</span>
                                <span className={styles.statLabel}>Rating</span>
                            </div>
                            <div className={styles.stat}>
                                <span className={styles.statValue}>{completedOrders.length}</span>
                                <span className={styles.statLabel}>Orders Completed</span>
                            </div>
                            <div className={styles.stat}>
                                <span className={styles.statValue}>{userServices.length}</span>
                                <span className={styles.statLabel}>Active Gigs</span>
                            </div>
                        </div>
                        <p className={styles.memberSince}>
                            Member since {memberSince.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
                        </p>
                    </div>
                </div>

                <div className={styles.section}>
                    <h2 className={styles.sectionTitle}>Services by {userName}</h2>
                    {userServices.length === 0 ? (
                        <p className={styles.emptyState}>No services available yet.</p>
                    ) : (
                        <div className={styles.servicesGrid}>
                            {userServices.map(service => (
                                <ServiceCard key={service.id} service={service} />
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </main>
    )
}
