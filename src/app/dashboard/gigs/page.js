'use client'

import { useAuth } from '@/context/AuthContext'
import { useService } from '@/context/ServiceContext'
import DashboardSidebar from '@/components/DashboardSidebar'
import Link from 'next/link'
import styles from '../page.module.css'

export default function MyGigsPage() {
    const { user } = useAuth()
    const { getServicesBySeller } = useService()

    if (!user) {
        return (
            <main className={styles.main}>
                <div className="container">
                    <p>Please sign in to view your gigs.</p>
                </div>
            </main>
        )
    }

    const myGigs = getServicesBySeller(user.id)

    return (
        <main className={styles.main}>
            <div className="container">
                <div className={styles.layout}>
                    <DashboardSidebar active="My Gigs" />

                    <div className={styles.content}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                            <div>
                                <h1 className={styles.pageTitle}>My Gigs</h1>
                                <p className={styles.pageSubtitle}>Manage your services</p>
                            </div>
                            <Link href="/create-service" className="btn btn-primary">
                                Create New Gig
                            </Link>
                        </div>

                        {myGigs.length === 0 ? (
                            <div className={styles.emptyState}>
                                <p>You haven't created any gigs yet.</p>
                                <Link href="/create-service" className="btn btn-primary" style={{ marginTop: '1rem' }}>
                                    Create Your First Gig
                                </Link>
                            </div>
                        ) : (
                            <div className={styles.orderList}>
                                {myGigs.map(gig => (
                                    <div key={gig.id} className={styles.orderCard}>
                                        <div className={styles.orderDetails}>
                                            <h4>{gig.title}</h4>
                                            <p className={styles.category}>{gig.category}</p>
                                            <p>{gig.description}</p>
                                            <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem', alignItems: 'center' }}>
                                                <p className={styles.price}>${gig.price}</p>
                                                <span style={{ color: 'var(--text-light)', fontSize: '14px' }}>
                                                    {gig.deliveryTime} day delivery
                                                </span>
                                            </div>
                                        </div>
                                        <div style={{ marginTop: '1rem', paddingTop: '1rem', borderTop: '1px solid var(--border)' }}>
                                            <Link href={`/services/${gig.id}`} className="btn btn-outline" style={{ marginRight: '0.5rem' }}>
                                                View
                                            </Link>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </main>
    )
}
