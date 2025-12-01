'use client'

import { useState, Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import styles from './page.module.css'
import ServiceCard from '@/components/ServiceCard'
import { useService } from '@/context/ServiceContext'

function ServicesContent() {
    const { services } = useService()
    const searchParams = useSearchParams()

    // Filter States
    const [selectedCategory, setSelectedCategory] = useState('All')
    const [priceRange, setPriceRange] = useState({ min: 0, max: 1000 })
    const [deliveryTime, setDeliveryTime] = useState('any') // any, 1, 3, 7
    const [minRating, setMinRating] = useState(0) // 0 means any

    // UI States
    const [showPriceFilter, setShowPriceFilter] = useState(false)
    const [showDeliveryFilter, setShowDeliveryFilter] = useState(false)
    const [showRatingFilter, setShowRatingFilter] = useState(false)

    const searchQuery = searchParams.get('search') || ''

    const categories = ['All', 'Graphics & Design', 'Programming & Tech', 'Writing & Translation', 'Video & Animation', 'Music & Audio', 'Digital Marketing', 'Business', 'Lifestyle', 'Home Services']

    // Filtering Logic
    let filteredServices = services

    // 1. Category Filter
    if (selectedCategory !== 'All') {
        filteredServices = filteredServices.filter(s => s.category === selectedCategory)
    }

    // 2. Search Query Filter
    if (searchQuery) {
        filteredServices = filteredServices.filter(s =>
            s.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            (s.description && s.description.toLowerCase().includes(searchQuery.toLowerCase()))
        )
    }

    // 3. Price Filter
    filteredServices = filteredServices.filter(s =>
        s.price >= priceRange.min && s.price <= priceRange.max
    )

    // 4. Delivery Time Filter
    if (deliveryTime !== 'any') {
        const days = parseInt(deliveryTime)
        filteredServices = filteredServices.filter(s => s.deliveryTime <= days)
    }

    // 5. Rating Filter
    if (minRating > 0) {
        filteredServices = filteredServices.filter(s => s.rating >= minRating)
    }

    const resetFilters = () => {
        setPriceRange({ min: 0, max: 1000 })
        setDeliveryTime('any')
        setMinRating(0)
        setSelectedCategory('All')
    }

    return (
        <main className={styles.main}>
            <div className="container">
                <header className={styles.header}>
                    <h1 className={styles.title}>
                        {searchQuery ? `Search results for "${searchQuery}"` : 'All Services'}
                    </h1>

                    {/* Top Filter Bar */}
                    <div className={styles.filterBar}>
                        {/* Category Dropdown (simplified as scrollable list for now, could be dropdown) */}
                        <div className={styles.categoryList}>
                            {categories.map(cat => (
                                <button
                                    key={cat}
                                    className={`${styles.filterPill} ${selectedCategory === cat ? styles.active : ''}`}
                                    onClick={() => setSelectedCategory(cat)}
                                >
                                    {cat}
                                </button>
                            ))}
                        </div>

                        <div className={styles.advancedFilters}>
                            {/* Price Filter */}
                            <div className={styles.filterDropdownContainer}>
                                <button
                                    className={`${styles.filterTrigger} ${showPriceFilter ? styles.active : ''}`}
                                    onClick={() => {
                                        setShowPriceFilter(!showPriceFilter)
                                        setShowDeliveryFilter(false)
                                        setShowRatingFilter(false)
                                    }}
                                >
                                    Budget
                                    <span className={styles.chevron}>▼</span>
                                </button>
                                {showPriceFilter && (
                                    <div className={styles.dropdownMenu}>
                                        <div className={styles.priceInputs}>
                                            <div className={styles.inputGroup}>
                                                <label>Min</label>
                                                <input
                                                    type="number"
                                                    value={priceRange.min}
                                                    onChange={(e) => setPriceRange({ ...priceRange, min: Number(e.target.value) })}
                                                    min="0"
                                                />
                                            </div>
                                            <div className={styles.inputGroup}>
                                                <label>Max</label>
                                                <input
                                                    type="number"
                                                    value={priceRange.max}
                                                    onChange={(e) => setPriceRange({ ...priceRange, max: Number(e.target.value) })}
                                                    min="0"
                                                />
                                            </div>
                                        </div>
                                        <div className={styles.dropdownActions}>
                                            <button className={styles.clearBtn} onClick={() => setPriceRange({ min: 0, max: 1000 })}>Clear</button>
                                            <button className={styles.applyBtn} onClick={() => setShowPriceFilter(false)}>Apply</button>
                                        </div>
                                    </div>
                                )}
                            </div>

                            {/* Delivery Time Filter */}
                            <div className={styles.filterDropdownContainer}>
                                <button
                                    className={`${styles.filterTrigger} ${showDeliveryFilter ? styles.active : ''}`}
                                    onClick={() => {
                                        setShowDeliveryFilter(!showDeliveryFilter)
                                        setShowPriceFilter(false)
                                        setShowRatingFilter(false)
                                    }}
                                >
                                    Delivery Time
                                    <span className={styles.chevron}>▼</span>
                                </button>
                                {showDeliveryFilter && (
                                    <div className={styles.dropdownMenu}>
                                        <div className={styles.radioGroup}>
                                            <label className={styles.radioLabel}>
                                                <input
                                                    type="radio"
                                                    name="delivery"
                                                    checked={deliveryTime === 'any'}
                                                    onChange={() => setDeliveryTime('any')}
                                                />
                                                Any Time
                                            </label>
                                            <label className={styles.radioLabel}>
                                                <input
                                                    type="radio"
                                                    name="delivery"
                                                    checked={deliveryTime === '1'}
                                                    onChange={() => setDeliveryTime('1')}
                                                />
                                                Up to 24 hours
                                            </label>
                                            <label className={styles.radioLabel}>
                                                <input
                                                    type="radio"
                                                    name="delivery"
                                                    checked={deliveryTime === '3'}
                                                    onChange={() => setDeliveryTime('3')}
                                                />
                                                Up to 3 days
                                            </label>
                                            <label className={styles.radioLabel}>
                                                <input
                                                    type="radio"
                                                    name="delivery"
                                                    checked={deliveryTime === '7'}
                                                    onChange={() => setDeliveryTime('7')}
                                                />
                                                Up to 7 days
                                            </label>
                                        </div>
                                        <div className={styles.dropdownActions}>
                                            <button className={styles.clearBtn} onClick={() => setDeliveryTime('any')}>Clear</button>
                                            <button className={styles.applyBtn} onClick={() => setShowDeliveryFilter(false)}>Apply</button>
                                        </div>
                                    </div>
                                )}
                            </div>

                            {/* Rating Filter */}
                            <div className={styles.filterDropdownContainer}>
                                <button
                                    className={`${styles.filterTrigger} ${showRatingFilter ? styles.active : ''}`}
                                    onClick={() => {
                                        setShowRatingFilter(!showRatingFilter)
                                        setShowPriceFilter(false)
                                        setShowDeliveryFilter(false)
                                    }}
                                >
                                    Seller Details
                                    <span className={styles.chevron}>▼</span>
                                </button>
                                {showRatingFilter && (
                                    <div className={styles.dropdownMenu}>
                                        <div className={styles.radioGroup}>
                                            <label className={styles.radioLabel}>
                                                <input
                                                    type="radio"
                                                    name="rating"
                                                    checked={minRating === 0}
                                                    onChange={() => setMinRating(0)}
                                                />
                                                All Levels
                                            </label>
                                            <label className={styles.radioLabel}>
                                                <input
                                                    type="radio"
                                                    name="rating"
                                                    checked={minRating === 4.5}
                                                    onChange={() => setMinRating(4.5)}
                                                />
                                                Top Rated (4.5+)
                                            </label>
                                        </div>
                                        <div className={styles.dropdownActions}>
                                            <button className={styles.clearBtn} onClick={() => setMinRating(0)}>Clear</button>
                                            <button className={styles.applyBtn} onClick={() => setShowRatingFilter(false)}>Apply</button>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>

                    <div className={styles.activeFilters}>
                        <span className={styles.resultCount}>{filteredServices.length} services available</span>
                        {(selectedCategory !== 'All' || priceRange.min > 0 || priceRange.max < 1000 || deliveryTime !== 'any' || minRating > 0) && (
                            <button className={styles.clearAllBtn} onClick={resetFilters}>Clear All Filters</button>
                        )}
                    </div>
                </header>

                <div className={styles.grid}>
                    {filteredServices.length === 0 ? (
                        <div className={styles.emptyState}>
                            <div className={styles.emptyIcon}>🔍</div>
                            <h3>No services found</h3>
                            <p>Try adjusting your search or filters to find what you're looking for.</p>
                            <button className={styles.resetBtn} onClick={resetFilters}>Clear Filters</button>
                        </div>
                    ) : (
                        filteredServices.map(service => (
                            <ServiceCard key={service.id} service={service} />
                        ))
                    )}
                </div>
            </div>
        </main>
    )
}

export default function ServicesClient() {
    return (
        <Suspense fallback={<div className="container" style={{ padding: '4rem 0', textAlign: 'center' }}>Loading services...</div>}>
            <ServicesContent />
        </Suspense>
    )
}
