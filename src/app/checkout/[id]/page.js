import styles from './page.module.css'

export default async function CheckoutPage({ params }) {
    const { id } = await params
    // Mock service data
    const service = {
        title: 'I will design a modern minimalist logo for your business',
        price: 45,
        fee: 2.50
    }

    const total = service.price + service.fee

    return (
        <main className={styles.main}>
            <div className="container">
                <h1 className={styles.title}>Checkout</h1>
                <div className={styles.grid}>
                    <div className={styles.paymentSection}>
                        <h2 className={styles.sectionTitle}>Payment Method</h2>
                        <div className={styles.paymentMethods}>
                            <div className={styles.method}>
                                <input type="radio" name="payment" id="card" defaultChecked />
                                <label htmlFor="card">Credit/Debit Card</label>
                            </div>
                            <div className={styles.method}>
                                <input type="radio" name="payment" id="paypal" />
                                <label htmlFor="paypal">PayPal</label>
                            </div>
                        </div>

                        <form className={styles.form}>
                            <div className={styles.field}>
                                <label className={styles.label}>Card Number</label>
                                <input type="text" className={styles.input} placeholder="0000 0000 0000 0000" />
                            </div>
                            <div className={styles.row}>
                                <div className={styles.field}>
                                    <label className={styles.label}>Expiration Date</label>
                                    <input type="text" className={styles.input} placeholder="MM/YY" />
                                </div>
                                <div className={styles.field}>
                                    <label className={styles.label}>CVV</label>
                                    <input type="text" className={styles.input} placeholder="123" />
                                </div>
                            </div>
                        </form>
                    </div>

                    <div className={styles.summarySection}>
                        <div className={styles.summaryCard}>
                            <h2 className={styles.cardTitle}>Order Summary</h2>
                            <div className={styles.item}>
                                <span className={styles.itemTitle}>{service.title}</span>
                                <span className={styles.itemPrice}>${service.price.toFixed(2)}</span>
                            </div>
                            <div className={styles.item}>
                                <span className={styles.itemLabel}>Service Fee</span>
                                <span className={styles.itemPrice}>${service.fee.toFixed(2)}</span>
                            </div>
                            <div className={styles.total}>
                                <span>Total</span>
                                <span>${total.toFixed(2)}</span>
                            </div>
                            <button className="btn btn-primary btn-block" style={{ width: '100%' }}>Confirm & Pay</button>
                            <p className={styles.secure}>🔒 SSL Secure Payment</p>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    )
}
