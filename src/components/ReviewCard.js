import styles from './ReviewCard.module.css'

export default function ReviewCard({ review }) {
    return (
        <div className={styles.card}>
            <div className={styles.header}>
                <div className={styles.avatar}>
                    {review.userName ? review.userName[0].toUpperCase() : 'U'}
                </div>
                <div className={styles.info}>
                    <span className={styles.name}>{review.userName}</span>
                    <span className={styles.date}>
                        {new Date(review.createdAt).toLocaleDateString()}
                    </span>
                </div>
                <div className={styles.rating}>
                    {'★'.repeat(review.rating)}
                    <span className={styles.emptyStars}>{'★'.repeat(5 - review.rating)}</span>
                </div>
            </div>
            <p className={styles.comment}>{review.comment}</p>
        </div>
    )
}
