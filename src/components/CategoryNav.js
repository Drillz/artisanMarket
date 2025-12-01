'use client'

import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import styles from './CategoryNav.module.css'

const categories = [
    'Graphics & Design',
    'Digital Marketing',
    'Writing & Translation',
    'Video & Animation',
    'Music & Audio',
    'Programming & Tech',
    'Business',
    'Lifestyle',
    'Data',
    'Photography'
]

export default function CategoryNav() {
    const searchParams = useSearchParams()
    const currentCategory = searchParams.get('category')

    return (
        <nav className={styles.nav}>
            <div className={`container ${styles.container}`}>
                <ul className={styles.list}>
                    {categories.map(category => (
                        <li key={category} className={styles.item}>
                            <Link
                                href={`/services?category=${encodeURIComponent(category)}`}
                                className={`${styles.link} ${currentCategory === category ? styles.active : ''}`}
                            >
                                {category}
                            </Link>
                        </li>
                    ))}
                </ul>
            </div>
        </nav>
    )
}
