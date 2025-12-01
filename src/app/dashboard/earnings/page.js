'use client'

import { useAuth } from '@/context/AuthContext'
import { useOrder } from '@/context/OrderContext'
import DashboardSidebar from '@/components/DashboardSidebar'
import styles from '../page.module.css'

export default function EarningsPage() {
    const { user } = useAuth()
    const { getOrdersBySeller } = useOrder()

    if (!user) {
        return (
            <main className={styles.main}>
                <div className="container">
                    <p>Please sign in to view your earnings.</p>
                </div>
            </main>
        )
    }

    const incomingOrders = getOrdersBySeller(user.id)
    const totalEarnings = incomingOrders.reduce((acc, order) => acc + order.price, 0)
    const completedOrders = incomingOrders.filter(o => o.status === 'Completed')
    const completedEarnings = completedOrders.reduce((acc, order) => acc + order.price, 0)
    const pendingEarnings = totalEarnings - completedEarnings

    return (
        <main className={styles.main}>
            <div className="container">
                <div className={styles.layout}>
                    <DashboardSidebar active="Earnings" />

                    <div className={styles.content}>
                        <h1 className={styles.pageTitle}>Earnings</h1>
                        <p className={styles.pageSubtitle}>Track your revenue</p>

                        <div className={styles.stats}>
                            <div className={styles.statCard}>
                                <h3>Total Earnings</h3>
                                <p className={styles.statValue}>${totalEarnings.toFixed(2)}</p>
                                <span className={styles.statLabel}>All time</span>
                            </div>
                            <div className={styles.statCard}>
                                <h3>Completed</h3>
                                <p className={styles.statValue}>${completedEarnings.toFixed(2)}</p>
                                <span className={styles.statLabel}>{completedOrders.length} orders</span>
                            </div>
                            <div className={styles.statCard}>
                                <h3>Pending</h3>
                                <p className={styles.statValue}>${pendingEarnings.toFixed(2)}</p>
                                <span className={styles.statLabel}>{incomingOrders.length - completedOrders.length} orders</span>
                            </div>
                        </div>

                        <div className={styles.section} style={{ marginTop: '2rem' }}>
                            <h2 className={styles.sectionTitle}>Recent Orders</h2>
                            {incomingOrders.length === 0 ? (
                                <div className={styles.emptyState}>
                                    <p>No orders yet. Start selling to earn!</p>
                                </div>
                            ) : (
                                <div className={styles.orderList}>
                                    {incomingOrders.slice(0, 10).map(order => (
                                        <div key={order.id} className={styles.orderCard}>
                                            <div className={styles.orderDetails}>
                                                <h4>{order.serviceTitle}</h4>
                                                <p>Order #{order.id}</p>
                                                <p>Date: {new Date(order.createdAt).toLocaleDateString()}</p>
                                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '0.5rem' }}>
                                                    <p className={styles.price}>${order.price}</p>
                                                    <span style={{
                                                        padding: '0.25rem 0.5rem',
                                                        borderRadius: '4px',
                                                        fontSize: '12px',
                                                        background: order.status === 'Completed' ? '#dcfce7' : '#fef3c7',
                                                        color: order.status === 'Completed' ? '#166534' : '#92400e'
                                                    }}>
                                                        {order.status}
                                                    </span>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </main>
    )
}
