'use client'

import { useState } from 'react'
import styles from './PricingCard.module.css'

export default function PricingCard({ packages, onOrder }) {
    const [selectedTier, setSelectedTier] = useState('Basic')

    // Fallback if packages are not defined (for legacy services)
    const tiers = packages || {
        Basic: { price: 0, deliveryTime: 1, description: 'Basic package', revisions: 1 },
        Standard: { price: 0, deliveryTime: 2, description: 'Standard package', revisions: 2 },
        Premium: { price: 0, deliveryTime: 3, description: 'Premium package', revisions: 3 }
    }

    const currentPackage = tiers[selectedTier] || tiers.Basic

    return (
        <div className={styles.card}>
            <div className={styles.tabs}>
                {['Basic', 'Standard', 'Premium'].map(tier => (
                    <button
                        key={tier}
                        className={`${styles.tab} ${selectedTier === tier ? styles.active : ''}`}
                        onClick={() => setSelectedTier(tier)}
                    >
                        {tier}
                    </button>
                ))}
            </div>

            <div className={styles.content}>
                <div className={styles.header}>
                    <h3 className={styles.tierName}>{selectedTier}</h3>
                    <span className={styles.price}>${currentPackage.price}</span>
                </div>
                <p className={styles.description}>
                    {currentPackage.description}
                </p>
                <div className={styles.features}>
                    <div className={styles.feature}>
                        <span className={styles.icon}>🕒</span>
                        {currentPackage.deliveryTime} Days Delivery
                    </div>
                    <div className={styles.feature}>
                        <span className={styles.icon}>🔄</span>
                        {currentPackage.revisions} Revisions
                    </div>
                    {selectedTier !== 'Basic' && (
                        <div className={styles.feature}>
                            <span className={styles.icon}>📁</span>
                            Source File
                        </div>
                    )}
                    {selectedTier === 'Premium' && (
                        <div className={styles.feature}>
                            <span className={styles.icon}>💎</span>
                            Commercial Use
                        </div>
                    )}
                </div>
            </div>

            <div className={styles.actions}>
                <button className={`btn btn-primary ${styles.btn}`} onClick={() => onOrder(selectedTier)}>
                    Continue (${currentPackage.price})
                </button>
                <button className={`btn btn-outline ${styles.btn}`}>Contact Seller</button>
            </div>
        </div>
    )
}
