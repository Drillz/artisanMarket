'use client'

import { useAuth } from '@/context/AuthContext'
import { useService } from '@/context/ServiceContext'
import { useOrder } from '@/context/OrderContext'
import DashboardSidebar from '@/components/DashboardSidebar'
import OrderStatusBadge from '@/components/OrderStatusBadge'
import SimpleChart from '@/components/SimpleChart'
import styles from './page.module.css'

export default function DashboardPage() {
    const { user } = useAuth()
    const { getServicesBySeller } = useService()
    const { getOrdersByBuyer, getOrdersBySeller, updateOrderStatus } = useOrder()

    if (!user) {
        return (
            <main className={styles.main}>
                <div className="container">
                    <p>Please sign in to view your dashboard.</p>
                </div>
            </main>
        )
    }

    const myGigs = getServicesBySeller(user.id)
    const myOrders = getOrdersByBuyer(user.id)
    const incomingOrders = getOrdersBySeller(user.id)

    // Calculate stats
    const activeOrdersCount = myOrders.length + incomingOrders.length
    const totalEarnings = incomingOrders.reduce((acc, order) => acc + order.price, 0)

    // Mock chart data (in a real app, this would come from historical order data)
    const earningsData = [
        { label: 'Mon', value: 50 },
        { label: 'Tue', value: 120 },
        { label: 'Wed', value: 80 },
        { label: 'Thu', value: 150 },
        { label: 'Fri', value: 200 },
        { label: 'Sat', value: 90 },
        { label: 'Sun', value: totalEarnings > 0 ? Math.floor(totalEarnings / 2) : 0 }, // Just to show some relation
    ]

    return (
        <main className={styles.main}>
            <div className="container">
                <div className={styles.layout}>
                    <DashboardSidebar active="Overview" />

                    <div className={styles.content}>
                        <h1 className={styles.title}>Dashboard</h1>

                        <div className={styles.statsGrid}>
                            <div className={styles.statCard}>
                                <h3>Active Orders</h3>
                                <p className={styles.statValue}>{activeOrdersCount}</p>
                            </div>
                            <div className={styles.statCard}>
                                <h3>My Gigs</h3>
                                <p className={styles.statValue}>{myGigs.length}</p>
                            </div>
                            <div className={styles.statCard}>
                                <h3>Total Earnings</h3>
                                <p className={styles.statValue}>${totalEarnings.toFixed(2)}</p>
                            </div>
                        </div>

                        <SimpleChart data={earningsData} title="Earnings (Last 7 Days)" />

                        <div className={styles.section}>
                            <h2 className={styles.sectionTitle}>Active Orders</h2>
                            {myOrders.length === 0 && incomingOrders.length === 0 ? (
                                <p className={styles.emptyState}>No active orders.</p>
                            ) : (
                                <div className={styles.orderList}>
                                    {myOrders.map(order => (
                                        <div key={order.id} className={styles.orderCard}>
                                            <div className={styles.orderHeader}>
                                                <span className={styles.orderId}>#{order.id}</span>
                                                <OrderStatusBadge status={order.status} />
                                            </div>
                                            <div className={styles.orderDetails}>
                                                <h4>{order.serviceTitle}</h4>
                                                <p>Delivery: {new Date(order.deliveryDate).toLocaleDateString()}</p>
                                                <p className={styles.price}>${order.price}</p>
                                            </div>
                                        </div>
                                    ))}
                                    {incomingOrders.map(order => (
                                        <div key={order.id} className={styles.orderCard}>
                                            <div className={styles.orderHeader}>
                                                <span className={styles.orderId}>#{order.id}</span>
                                                <OrderStatusBadge status={order.status} />
                                            </div>
                                            <div className={styles.orderDetails}>
                                                <h4>{order.serviceTitle}</h4>
                                                <p>Delivery: {new Date(order.deliveryDate).toLocaleDateString()}</p>
                                                <p className={styles.price}>${order.price}</p>
                                            </div>
                                            <div className={styles.orderActions}>
                                                <p className={styles.sellerLabel}>You're selling this</p>
                                                <select
                                                    value={order.status}
                                                    onChange={(e) => updateOrderStatus(order.id, e.target.value)}
                                                    className={styles.statusSelect}
                                                >
                                                    <option value="Pending">Pending</option>
                                                    <option value="In Progress">In Progress</option>
                                                    <option value="Delivered">Delivered</option>
                                                    <option value="Completed">Completed</option>
                                                    <option value="Cancelled">Cancelled</option>
                                                </select>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>

                        <div className={styles.section}>
                            <h2 className={styles.sectionTitle}>My Gigs</h2>
                            {myGigs.length === 0 ? (
                                <p className={styles.emptyState}>You haven't posted any gigs yet.</p>
                            ) : (
                                <div className={styles.orderList}>
                                    {myGigs.map(gig => (
                                        <div key={gig.id} className={styles.orderCard}>
                                            <div className={styles.orderDetails}>
                                                <h4>{gig.title}</h4>
                                                <p>{gig.category}</p>
                                                <p className={styles.price}>${gig.price}</p>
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
