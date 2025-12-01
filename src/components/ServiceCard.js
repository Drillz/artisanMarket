'use client'
import styles from './ServiceCard.module.css'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

export default function ServiceCard({ service }) {
    const router = useRouter()

    const handleSellerClick = (e) => {
        e.preventDefault()
        e.stopPropagation() // Prevent card click
        router.push(`/profile/${service.sellerId}`)
    }

    return (
        <Link href={`/services/${service.id}`} className={styles.card}>
            <div className={styles.imageWrapper}>
                {service.images && service.images.length > 0 ? (
                    <div
                        className={styles.placeholderImage}
                        style={{
                            backgroundImage: `url(${service.images[0]})`,
                            backgroundSize: 'cover',
                            backgroundPosition: 'center'
                        }}
                    ></div>
                ) : (
                    <div className={styles.placeholderImage} style={{ backgroundColor: service.color || '#e2e8f0' }}></div>
                )}
            </div>
            <div className={styles.content}>
                <div className={styles.seller}>
                    <div className={styles.avatar}></div>
                    <span
                        className={styles.sellerName}
                        onClick={handleSellerClick}
                        style={{ cursor: 'pointer' }}
                    >
                        {service.sellerName}
                    </span>
                    <span className={styles.level}>Level 2</span>
                </div>
                <h3 className={styles.title}>{service.title}</h3>
                <div className={styles.rating}>
                    <span className={styles.star}>★</span>
                    <span className={styles.score}>{service.rating}</span>
                    <span className={styles.count}>({service.reviewCount})</span>
                </div>
                <div className={styles.footer}>
                    <span className={styles.startingAt}>Starting at</span>
                    <span className={styles.price}>${service.price}</span>
                </div>
            </div>
        </Link>
    )
}
