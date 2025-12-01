'use client'

import { createContext, useContext, useState, useEffect } from 'react'

const ReviewContext = createContext()

export function ReviewProvider({ children }) {
    const [reviews, setReviews] = useState([])

    useEffect(() => {
        const storedReviews = localStorage.getItem('reviews')
        if (storedReviews) {
            setReviews(JSON.parse(storedReviews))
        } else {
            // Mock initial reviews
            const initialReviews = [
                {
                    id: 'rev-1',
                    serviceId: '1', // Assuming service ID 1 exists
                    userId: 'user-2',
                    userName: 'Jane Doe',
                    rating: 5,
                    comment: 'Excellent service! Highly recommended.',
                    createdAt: new Date(Date.now() - 86400000 * 2).toISOString() // 2 days ago
                },
                {
                    id: 'rev-2',
                    serviceId: '1',
                    userId: 'user-3',
                    userName: 'Bob Smith',
                    rating: 4,
                    comment: 'Good work, but delivery was a bit late.',
                    createdAt: new Date(Date.now() - 86400000 * 5).toISOString() // 5 days ago
                }
            ]
            setReviews(initialReviews)
            localStorage.setItem('reviews', JSON.stringify(initialReviews))
        }
    }, [])

    const addReview = (review) => {
        const newReview = {
            id: 'rev-' + Date.now(),
            createdAt: new Date().toISOString(),
            ...review
        }
        const updatedReviews = [newReview, ...reviews]
        setReviews(updatedReviews)
        localStorage.setItem('reviews', JSON.stringify(updatedReviews))
        return newReview
    }

    const getReviewsByService = (serviceId) => {
        return reviews.filter(r => r.serviceId === serviceId)
    }

    const getAverageRating = (serviceId) => {
        const serviceReviews = getReviewsByService(serviceId)
        if (serviceReviews.length === 0) return 0
        const sum = serviceReviews.reduce((acc, r) => acc + r.rating, 0)
        return (sum / serviceReviews.length).toFixed(1)
    }

    return (
        <ReviewContext.Provider value={{ reviews, addReview, getReviewsByService, getAverageRating }}>
            {children}
        </ReviewContext.Provider>
    )
}

export function useReview() {
    return useContext(ReviewContext)
}
