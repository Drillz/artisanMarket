'use client'

import { useState, useEffect } from 'react'
import { useRouter, useParams } from 'next/navigation'
import { useService } from '@/context/ServiceContext'
import { useOrder } from '@/context/OrderContext'
import { useAuth } from '@/context/AuthContext'
import { useReview } from '@/context/ReviewContext'
import styles from './page.module.css'
import PricingCard from '@/components/PricingCard'
import ReviewCard from '@/components/ReviewCard'

export default function ServiceClient() {
    const params = useParams()
    const id = params.id
    const router = useRouter()
    const { getServiceById } = useService()
    const { createOrder } = useOrder()
    const { user } = useAuth()
    const { getReviewsByService, addReview, getAverageRating } = useReview()

    const [service, setService] = useState(null)
    const [reviews, setReviews] = useState([])
    const [averageRating, setAverageRating] = useState(0)
    const [selectedImageIndex, setSelectedImageIndex] = useState(0)

    // Review form state
    const [rating, setRating] = useState(5)
    const [comment, setComment] = useState('')
    const [showReviewForm, setShowReviewForm] = useState(false)

    useEffect(() => {
        if (id) {
            const foundService = getServiceById(id)
            setService(foundService)

            // Load reviews
            const serviceReviews = getReviewsByService(id)
            setReviews(serviceReviews)
            setAverageRating(getAverageRating(id))
        }
    }, [id, getServiceById, getReviewsByService, getAverageRating])

    const handleOrder = (tier = 'Basic') => {
        if (!user) {
            alert('Please sign in to place an order')
            router.push('/login')
            return
        }
        if (user.id === service.sellerId) {
            alert('You cannot order your own service')
            return
        }

        // Determine package details
        let orderDetails = {}
        if (service.packages && service.packages[tier]) {
            orderDetails = {
                ...service,
                price: service.packages[tier].price,
                deliveryTime: service.packages[tier].deliveryTime,
                packageTier: tier
            }
        } else {
            // Legacy fallback
            orderDetails = {
                ...service,
                packageTier: 'Standard' // Default for legacy
            }
        }

        createOrder(orderDetails, user)
        router.push('/dashboard')
        setTimeout(() => {
            alert(`Order placed successfully for ${tier} package! Check your dashboard.`)
        }, 100)
    }

    const handleSubmitReview = (e) => {
        e.preventDefault()
        if (!user) return

        const newReview = {
            serviceId: id,
            userId: user.id,
            userName: user.name,
            rating: Number(rating),
            comment
        }

        addReview(newReview)

        // Refresh reviews
        const updatedReviews = getReviewsByService(id)
        setReviews(updatedReviews)
        setAverageRating(getAverageRating(id))

        // Reset form
        setComment('')
        setRating(5)
        setShowReviewForm(false)
    }

    if (!service) {
        return (
            <main className={styles.main}>
                <div className="container">
                    <p>Loading service...</p>
                </div>
            </main>
        )
    }

    return (
        <main className={styles.main}>
            <div className="container">
                <div className={styles.grid}>
                    <div className={styles.content}>
                        <h1 className={styles.title}>{service.title}</h1>
                        <div className={styles.meta}>
                            <div className={styles.seller}>
                                <div className={styles.avatar}>{service.sellerName[0]}</div>
                                <span className={styles.sellerName}>{service.sellerName}</span>
                                <span className={styles.separator}>|</span>
                                <div className={styles.rating}>
                                    <span className={styles.star}>★</span>
                                    <span>{averageRating || service.rating}</span>
                                    <span className={styles.count}>({reviews.length} reviews)</span>
                                </div>
                            </div>
                        </div>

                        <div className={styles.gallery}>
                            {service.images && service.images.length > 0 ? (
                                <>
                                    <div className={styles.mainImage} style={{ backgroundImage: `url(${service.images[selectedImageIndex] || service.images[0]})`, backgroundColor: 'transparent' }}></div>
                                    <div className={styles.thumbnails}>
                                        {service.images.map((img, index) => (
                                            <div
                                                key={index}
                                                className={`${styles.thumb} ${selectedImageIndex === index ? styles.activeThumb : ''}`}
                                                style={{ backgroundImage: `url(${img})` }}
                                                onClick={() => setSelectedImageIndex(index)}
                                            ></div>
                                        ))}
                                    </div>
                                </>
                            ) : (
                                <>
                                    <div className={styles.mainImage} style={{ backgroundColor: service.color }}></div>
                                    <div className={styles.thumbnails}>
                                        <div className={styles.thumb} style={{ backgroundColor: service.color, opacity: 0.5 }}></div>
                                    </div>
                                </>
                            )}
                        </div>

                        <div className={styles.description}>
                            <h2 className={styles.sectionTitle}>About This Gig</h2>
                            <div dangerouslySetInnerHTML={{ __html: service.description ? service.description.replace(/\n/g, '<br/>') : '' }} />
                        </div>

                        <div className={styles.reviews}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                                <h2 className={styles.sectionTitle} style={{ marginBottom: 0 }}>Reviews</h2>
                                {user && !showReviewForm && (
                                    <button
                                        className="btn btn-outline"
                                        onClick={() => setShowReviewForm(true)}
                                    >
                                        Write a Review
                                    </button>
                                )}
                            </div>

                            {showReviewForm && (
                                <form onSubmit={handleSubmitReview} style={{ marginBottom: '2rem', padding: '1.5rem', background: 'var(--card-bg)', borderRadius: '8px', border: '1px solid var(--border)' }}>
                                    <h3 style={{ marginBottom: '1rem' }}>Write your review</h3>
                                    <div style={{ marginBottom: '1rem' }}>
                                        <label style={{ display: 'block', marginBottom: '0.5rem' }}>Rating</label>
                                        <select
                                            value={rating}
                                            onChange={(e) => setRating(e.target.value)}
                                            style={{ padding: '0.5rem', borderRadius: '4px', border: '1px solid var(--border)' }}
                                        >
                                            <option value="5">5 - Excellent</option>
                                            <option value="4">4 - Very Good</option>
                                            <option value="3">3 - Good</option>
                                            <option value="2">2 - Fair</option>
                                            <option value="1">1 - Poor</option>
                                        </select>
                                    </div>
                                    <div style={{ marginBottom: '1rem' }}>
                                        <label style={{ display: 'block', marginBottom: '0.5rem' }}>Comment</label>
                                        <textarea
                                            value={comment}
                                            onChange={(e) => setComment(e.target.value)}
                                            rows="4"
                                            style={{ width: '100%', padding: '0.75rem', borderRadius: '4px', border: '1px solid var(--border)' }}
                                            required
                                        ></textarea>
                                    </div>
                                    <div style={{ display: 'flex', gap: '1rem' }}>
                                        <button type="submit" className="btn btn-primary">Submit Review</button>
                                        <button type="button" className="btn btn-outline" onClick={() => setShowReviewForm(false)}>Cancel</button>
                                    </div>
                                </form>
                            )}

                            <div className={styles.reviewList}>
                                {reviews.length === 0 ? (
                                    <p>No reviews yet. Be the first to review!</p>
                                ) : (
                                    reviews.map(review => (
                                        <ReviewCard key={review.id} review={review} />
                                    ))
                                )}
                            </div>
                        </div>
                    </div>

                    <div className={styles.sidebar}>
                        <PricingCard packages={service.packages} onOrder={handleOrder} />
                    </div>
                </div>
            </div>
        </main>
    )
}
