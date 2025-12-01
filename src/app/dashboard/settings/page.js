'use client'

import { useState } from 'react'
import { useAuth } from '@/context/AuthContext'
import DashboardSidebar from '@/components/DashboardSidebar'
import styles from '../page.module.css'

export default function SettingsPage() {
    const { user } = useAuth()
    const [formData, setFormData] = useState({
        name: user?.name || '',
        email: user?.email || '',
        bio: '',
        location: '',
    })
    const [saved, setSaved] = useState(false)

    if (!user) {
        return (
            <main className={styles.main}>
                <div className="container">
                    <p>Please sign in to access settings.</p>
                </div>
            </main>
        )
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        // In a real app, this would update the user profile
        setSaved(true)
        setTimeout(() => setSaved(false), 3000)
    }

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        })
    }

    return (
        <main className={styles.main}>
            <div className="container">
                <div className={styles.layout}>
                    <DashboardSidebar active="Settings" />

                    <div className={styles.content}>
                        <h1 className={styles.pageTitle}>Settings</h1>
                        <p className={styles.pageSubtitle}>Manage your account</p>

                        {saved && (
                            <div style={{
                                padding: '1rem',
                                background: '#dcfce7',
                                color: '#166534',
                                borderRadius: '8px',
                                marginBottom: '1.5rem'
                            }}>
                                Settings saved successfully!
                            </div>
                        )}

                        <form onSubmit={handleSubmit} style={{ maxWidth: '600px' }}>
                            <div style={{ marginBottom: '1.5rem' }}>
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>
                                    Name
                                </label>
                                <input
                                    type="text"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    style={{
                                        width: '100%',
                                        padding: '0.75rem',
                                        border: '1px solid var(--border)',
                                        borderRadius: '8px',
                                        fontSize: '1rem'
                                    }}
                                />
                            </div>

                            <div style={{ marginBottom: '1.5rem' }}>
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>
                                    Email
                                </label>
                                <input
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    style={{
                                        width: '100%',
                                        padding: '0.75rem',
                                        border: '1px solid var(--border)',
                                        borderRadius: '8px',
                                        fontSize: '1rem'
                                    }}
                                />
                            </div>

                            <div style={{ marginBottom: '1.5rem' }}>
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>
                                    Bio
                                </label>
                                <textarea
                                    name="bio"
                                    value={formData.bio}
                                    onChange={handleChange}
                                    rows="4"
                                    placeholder="Tell us about yourself..."
                                    style={{
                                        width: '100%',
                                        padding: '0.75rem',
                                        border: '1px solid var(--border)',
                                        borderRadius: '8px',
                                        fontSize: '1rem',
                                        fontFamily: 'inherit'
                                    }}
                                />
                            </div>

                            <div style={{ marginBottom: '1.5rem' }}>
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>
                                    Location
                                </label>
                                <input
                                    type="text"
                                    name="location"
                                    value={formData.location}
                                    onChange={handleChange}
                                    placeholder="City, Country"
                                    style={{
                                        width: '100%',
                                        padding: '0.75rem',
                                        border: '1px solid var(--border)',
                                        borderRadius: '8px',
                                        fontSize: '1rem'
                                    }}
                                />
                            </div>

                            <button type="submit" className="btn btn-primary">
                                Save Changes
                            </button>
                        </form>

                        <div style={{ marginTop: '3rem', paddingTop: '2rem', borderTop: '1px solid var(--border)' }}>
                            <h3 style={{ marginBottom: '1rem', color: '#dc2626' }}>Danger Zone</h3>
                            <p style={{ color: 'var(--text-light)', marginBottom: '1rem' }}>
                                Once you delete your account, there is no going back.
                            </p>
                            <button
                                className="btn"
                                style={{
                                    background: '#fee2e2',
                                    color: '#991b1b',
                                    border: '1px solid #fecaca'
                                }}
                            >
                                Delete Account
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    )
}
