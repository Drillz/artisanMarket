import styles from './SimpleChart.module.css'

export default function SimpleChart({ data, title, color = 'var(--primary)' }) {
    const max = Math.max(...data.map(d => d.value))

    return (
        <div className={styles.chartContainer}>
            <h3 className={styles.title}>{title}</h3>
            <div className={styles.chart}>
                {data.map((item, index) => (
                    <div key={index} className={styles.barWrapper}>
                        <div
                            className={styles.bar}
                            style={{
                                height: `${(item.value / max) * 100}%`,
                                backgroundColor: color
                            }}
                        >
                            <span className={styles.tooltip}>${item.value}</span>
                        </div>
                        <span className={styles.label}>{item.label}</span>
                    </div>
                ))}
            </div>
        </div>
    )
}
