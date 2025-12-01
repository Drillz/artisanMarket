import styles from './OrderStatusBadge.module.css'

export default function OrderStatusBadge({ status }) {
    const getStatusClass = () => {
        switch (status) {
            case 'Pending': return styles.pending
            case 'In Progress': return styles.inProgress
            case 'Delivered': return styles.delivered
            case 'Completed': return styles.completed
            case 'Cancelled': return styles.cancelled
            default: return styles.pending
        }
    }

    return (
        <span className={`${styles.badge} ${getStatusClass()}`}>
            {status}
        </span>
    )
}
