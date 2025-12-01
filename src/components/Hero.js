import styles from './Hero.module.css'

export default function Hero() {
    return (
        <section className={styles.hero}>
            <div className={`container ${styles.container}`}>
                <div className={styles.content}>
                    <h1 className={styles.title}>
                        Find the perfect <span className={styles.highlight}>freelance services</span> for your business
                    </h1>
                    <div className={styles.searchBox}>
                        <input
                            type="text"
                            placeholder="Try 'building mobile app'"
                            className={styles.input}
                        />
                        <button className={styles.searchBtn}>Search</button>
                    </div>
                    <div className={styles.popular}>
                        <span>Popular:</span>
                        <button className={styles.tag}>Website Design</button>
                        <button className={styles.tag}>WordPress</button>
                        <button className={styles.tag}>Logo Design</button>
                        <button className={styles.tag}>Video Editing</button>
                    </div>
                </div>
                <div className={styles.imageWrapper}>
                    {/* Placeholder for hero image */}
                    <div className={styles.placeholderImage}></div>
                </div>
            </div>
        </section>
    )
}
