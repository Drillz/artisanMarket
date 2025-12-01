import styles from './CategoryGrid.module.css'

const categories = [
    { name: 'Graphics & Design', icon: '🎨' },
    { name: 'Digital Marketing', icon: '📱' },
    { name: 'Writing & Translation', icon: '✍️' },
    { name: 'Video & Animation', icon: '🎬' },
    { name: 'Music & Audio', icon: '🎵' },
    { name: 'Programming & Tech', icon: '💻' },
    { name: 'Business', icon: '💼' },
    { name: 'Lifestyle', icon: '🧘' },
]

export default function CategoryGrid() {
    return (
        <section className={styles.section}>
            <div className="container">
                <h2 className={styles.heading}>Explore the Marketplace</h2>
                <div className={styles.grid}>
                    {categories.map((cat) => (
                        <div key={cat.name} className={styles.card}>
                            <span className={styles.icon}>{cat.icon}</span>
                            <h3 className={styles.name}>{cat.name}</h3>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
