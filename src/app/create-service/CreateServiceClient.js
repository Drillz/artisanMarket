'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/context/AuthContext'
import { useService } from '@/context/ServiceContext'
import styles from './page.module.css'

export default function CreateServiceClient() {
    const [step, setStep] = useState(1)
    const { user } = useAuth()
    const serviceContext = useService()
    const router = useRouter()

    // Form State
    const [title, setTitle] = useState('')
    const [category, setCategory] = useState('Graphics & Design')
    const [description, setDescription] = useState('')
    const [images, setImages] = useState([])

    // Package State
    const [activeTier, setActiveTier] = useState('Basic')
    const [packages, setPackages] = useState({
        Basic: { price: '', deliveryTime: '', revisions: 1, description: '' },
        Standard: { price: '', deliveryTime: '', revisions: 2, description: '' },
        Premium: { price: '', deliveryTime: '', revisions: 3, description: '' }
    })

    const updatePackage = (field, value) => {
        setPackages(prev => ({
            ...prev,
            [activeTier]: {
                ...prev[activeTier],
                [field]: value
            }
        }))
    }

    const handleImageChange = (index, value) => {
        const newImages = [...images]
        newImages[index] = value
        setImages(newImages)
    }

    const handleSubmit = () => {
        if (!user) {
            alert('Please sign in to publish a service')
            router.push('/login')
            return
        }

        // Validation
        if (!packages.Basic.price || !packages.Basic.deliveryTime) {
            alert('Please fill in at least the Basic package details')
            setStep(2)
            return
        }

        const newService = {
            title,
            category,
            description,
            sellerName: user.name,
            sellerId: user.id,
            images: images.filter(img => img && img.trim() !== ''),
            packages: {
                Basic: { ...packages.Basic, price: Number(packages.Basic.price), deliveryTime: Number(packages.Basic.deliveryTime) },
                Standard: { ...packages.Standard, price: Number(packages.Standard.price) || 0, deliveryTime: Number(packages.Standard.deliveryTime) || 0 },
                Premium: { ...packages.Premium, price: Number(packages.Premium.price) || 0, deliveryTime: Number(packages.Premium.deliveryTime) || 0 }
            },
            // Top-level fields for sorting/filtering
            price: Number(packages.Basic.price),
            deliveryTime: Number(packages.Basic.deliveryTime)
        }

        try {
            if (serviceContext?.addService) {
                serviceContext.addService(newService)
                router.push('/dashboard')
            } else {
                alert('Service creation is temporarily unavailable. Please try again.')
            }
        } catch (error) {
            alert('Error creating service. Please try again.')
        }
    }

    return (
        <main className={styles.main}>
            <div className="container">
                <div className={styles.wrapper}>
                    <h1 className={styles.title}>Create a New Service</h1>

                    <div className={styles.progress}>
                        <div className={`${styles.step} ${step >= 1 ? styles.active : ''}`}>1. Overview</div>
                        <div className={`${styles.step} ${step >= 2 ? styles.active : ''}`}>2. Pricing</div>
                        <div className={`${styles.step} ${step >= 3 ? styles.active : ''}`}>3. Description</div>
                    </div>

                    <div className={styles.form}>
                        {step === 1 && (
                            <>
                                <div className={styles.field}>
                                    <label className={styles.label}>Service Title</label>
                                    <input
                                        type="text"
                                        className={styles.input}
                                        placeholder="I will do something I'm really good at"
                                        value={title}
                                        onChange={(e) => setTitle(e.target.value)}
                                        required
                                    />
                                </div>
                                <div className={styles.field}>
                                    <label className={styles.label}>Category</label>
                                    <select
                                        className={styles.select}
                                        value={category}
                                        onChange={(e) => setCategory(e.target.value)}
                                    >
                                        <option>Graphics & Design</option>
                                        <option>Digital Marketing</option>
                                        <option>Writing & Translation</option>
                                        <option>Video & Animation</option>
                                        <option>Music & Audio</option>
                                        <option>Programming & Tech</option>
                                        <option>Business</option>
                                        <option>Lifestyle</option>
                                    </select>
                                </div>
                                <button type="button" className="btn btn-primary" onClick={() => setStep(2)}>Next</button>
                            </>
                        )}

                        {step === 2 && (
                            <>
                                <div className={styles.tabs}>
                                    {['Basic', 'Standard', 'Premium'].map(tier => (
                                        <button
                                            key={tier}
                                            className={`${styles.tab} ${activeTier === tier ? styles.active : ''}`}
                                            onClick={() => setActiveTier(tier)}
                                        >
                                            {tier}
                                        </button>
                                    ))}
                                </div>

                                <div className={styles.packageForm}>
                                    <div className={styles.field}>
                                        <label className={styles.label}>{activeTier} Package Price ($)</label>
                                        <input
                                            type="number"
                                            className={styles.input}
                                            placeholder="50"
                                            value={packages[activeTier].price}
                                            onChange={(e) => updatePackage('price', e.target.value)}
                                        />
                                    </div>
                                    <div className={styles.field}>
                                        <label className={styles.label}>Delivery Time (Days)</label>
                                        <input
                                            type="number"
                                            className={styles.input}
                                            placeholder="3"
                                            value={packages[activeTier].deliveryTime}
                                            onChange={(e) => updatePackage('deliveryTime', e.target.value)}
                                        />
                                    </div>
                                    <div className={styles.field}>
                                        <label className={styles.label}>Revisions</label>
                                        <input
                                            type="number"
                                            className={styles.input}
                                            placeholder="1"
                                            value={packages[activeTier].revisions}
                                            onChange={(e) => updatePackage('revisions', e.target.value)}
                                        />
                                    </div>
                                    <div className={styles.field}>
                                        <label className={styles.label}>Package Description</label>
                                        <textarea
                                            className={styles.textarea}
                                            rows={3}
                                            placeholder={`Describe what's included in the ${activeTier} package...`}
                                            value={packages[activeTier].description}
                                            onChange={(e) => updatePackage('description', e.target.value)}
                                        ></textarea>
                                    </div>
                                </div>

                                <div className={styles.buttons}>
                                    <button type="button" className="btn btn-outline" onClick={() => setStep(1)}>Back</button>
                                    <button type="button" className="btn btn-primary" onClick={() => setStep(3)}>Next</button>
                                </div>
                            </>
                        )}

                        {step === 3 && (
                            <>
                                <div className={styles.field}>
                                    <label className={styles.label}>About This Gig</label>
                                    <textarea
                                        className={styles.textarea}
                                        rows={6}
                                        placeholder="Describe your service in detail..."
                                        value={description}
                                        onChange={(e) => setDescription(e.target.value)}
                                        required
                                    ></textarea>
                                </div>
                                <div className={styles.field}>
                                    <label className={styles.label}>Image URLs (Optional)</label>
                                    <p style={{ fontSize: '0.875rem', color: 'var(--text-light)', marginBottom: '0.5rem' }}>
                                        Add up to 3 image URLs to showcase your work.
                                    </p>
                                    <input
                                        type="url"
                                        className={styles.input}
                                        placeholder="https://example.com/image1.jpg"
                                        value={images[0] || ''}
                                        onChange={(e) => handleImageChange(0, e.target.value)}
                                        style={{ marginBottom: '0.5rem' }}
                                    />
                                    <input
                                        type="url"
                                        className={styles.input}
                                        placeholder="https://example.com/image2.jpg"
                                        value={images[1] || ''}
                                        onChange={(e) => handleImageChange(1, e.target.value)}
                                        style={{ marginBottom: '0.5rem' }}
                                    />
                                    <input
                                        type="url"
                                        className={styles.input}
                                        placeholder="https://example.com/image3.jpg"
                                        value={images[2] || ''}
                                        onChange={(e) => handleImageChange(2, e.target.value)}
                                    />
                                </div>
                                <div className={styles.buttons}>
                                    <button type="button" className="btn btn-outline" onClick={() => setStep(2)}>Back</button>
                                    <button type="button" className="btn btn-primary" onClick={handleSubmit}>Publish Service</button>
                                </div>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </main>
    )
}
