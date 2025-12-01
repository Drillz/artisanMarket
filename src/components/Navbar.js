'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/context/AuthContext'
import styles from './Navbar.module.css'

export default function Navbar() {
    const { user, logout } = useAuth()
    const router = useRouter()
    const [searchQuery, setSearchQuery] = useState('')

    const handleSearch = (e) => {
        e.preventDefault()
        if (searchQuery.trim()) {
            router.push(`/services?search=${encodeURIComponent(searchQuery.trim())}`)
        }
    }

    return (
        <nav className={styles.nav}>
            <div className={`container ${styles.container}`}>
                <Link href="/" className={styles.logo}>
                    Artisan<span className={styles.logoAccent}>Market</span>
                </Link>

                <form onSubmit={handleSearch} className={styles.search}>
                    <input
                        type="text"
                        placeholder="What service are you looking for?"
                        className={styles.searchInput}
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                    <button type="submit" className={styles.searchBtn}>
                        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                            <path d="M9 17A8 8 0 1 0 9 1a8 8 0 0 0 0 16zM18 18l-4-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                        </svg>
                    </button>
                </form>

                <div className={styles.links}>
                    <Link href="/services" className={styles.link}>Explore</Link>
                    <Link href="/create-service" className={styles.link}>Become a Seller</Link>

                    {user ? (
                        <>
                            <Link href="/messages" className={styles.link}>Messages</Link>
                            <Link href="/dashboard" className={styles.userInfo}>
                                <span className={styles.welcome}>Hi, {user.name}</span>
                                <div className={styles.avatar}>
                                    {user.name[0]}
                                </div>
                            </Link>
                            <button onClick={logout} className={styles.link} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>Logout</button>
                        </>
                    ) : (
                        <>
                            <Link href="/login" className={styles.link}>Sign In</Link>
                            <Link href="/join" className={`btn btn-outline ${styles.joinBtn}`}>Join</Link>
                        </>
                    )}
                </div>
            </div>
        </nav>
    )
}
