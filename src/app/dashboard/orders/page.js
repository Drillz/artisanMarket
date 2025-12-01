'use client'

import { useAuth } from '@/context/AuthContext'
import { useOrder } from '@/context/OrderContext'
import DashboardSidebar from '@/components/DashboardSidebar'
import OrderStatusBadge from '@/components/OrderStatusBadge'
import styles from '../page.module.css'

export default function MyOrdersPage() {
    const { user } = useAuth()
    const { getOrdersByBuyer } = useOrder()

    if (!user) {
        return (
            <main className={styles.main}>
                <div className="container">
                    <p>Please sign in to view your orders.</p>
                </div>
            </main>
        )
    }

    const myOrders = getOrdersByBuyer(user.id)

    return (
        <main className={styles.main}>
            <div className="container">
                <div className={styles.layout}>
                    <DashboardSidebar active="My Orders" />

                    <div className={styles.content}>
                        <h1 className={styles.pageTitle}>My Orders</h1>
                        <p className={styles.pageSubtitle}>Track all your service orders</p>

                        {myOrders.length === 0 ? (
                            <div className={styles.emptyState}>
                                <p>You haven't placed any orders yet.</p>
                                <a href="/services" className="btn btn-primary" style={{ marginTop: '1rem' }}>Browse Services</a>
                            </div>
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
                                            <p>Ordered: {new Date(order.createdAt).toLocaleDateString()}</p>
                                            <p>Delivery: {new Date(order.deliveryDate).toLocaleDateString()}</p>
                                            <p className={styles.price}>${order.price}</p>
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
