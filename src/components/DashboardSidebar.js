import Link from 'next/link'
import styles from './DashboardSidebar.module.css'

export default function DashboardSidebar({ active = 'Overview' }) {
    return (
        <aside className={styles.sidebar}>
            <nav className={styles.nav}>
                <Link
                    href="/dashboard"
                    className={`${styles.link} ${active === 'Overview' ? styles.active : ''}`}
                >
                    Overview
                </Link>
                <Link
                    href="/dashboard/orders"
                    className={`${styles.link} ${active === 'My Orders' ? styles.active : ''}`}
                >
                    My Orders
                </Link>
                <Link
                    href="/dashboard/gigs"
                    className={`${styles.link} ${active === 'My Gigs' ? styles.active : ''}`}
                >
                    My Gigs
                </Link>
                <Link
                    href="/dashboard/earnings"
                    className={`${styles.link} ${active === 'Earnings' ? styles.active : ''}`}
                >
                    Earnings
                </Link>
                <Link
                    href="/dashboard/settings"
                    className={`${styles.link} ${active === 'Settings' ? styles.active : ''}`}
                >
                    Settings
                </Link>
            </nav>
        </aside>
    )
}
