import { useState, useEffect, useRef } from 'react'
import styles from './MessageThread.module.css'

export default function MessageThread({ conversation, currentUserId, onSendMessage }) {
    const [newMessage, setNewMessage] = useState('')
    const [showOfferForm, setShowOfferForm] = useState(false)
    const [offerDetails, setOfferDetails] = useState({
        description: '',
        price: '',
        deliveryTime: ''
    })
    const messagesEndRef = useRef(null)

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
    }

    useEffect(() => {
        scrollToBottom()
    }, [conversation.messages])

    const handleSubmit = (e) => {
        e.preventDefault()
        if (!newMessage.trim()) return

        onSendMessage(conversation.id, newMessage, currentUserId)
        setNewMessage('')
    }

    const handleSendOffer = (e) => {
        e.preventDefault()
        if (!offerDetails.description || !offerDetails.price || !offerDetails.deliveryTime) {
            alert('Please fill in all offer details')
            return
        }

        onSendMessage(conversation.id, "Here's a custom offer", currentUserId, 'offer', {
            description: offerDetails.description,
            price: Number(offerDetails.price),
            deliveryTime: Number(offerDetails.deliveryTime)
        })

        setShowOfferForm(false)
        setOfferDetails({ description: '', price: '', deliveryTime: '' })
    }

    return (
        <div className={styles.thread}>
            <div className={styles.messages}>
                {conversation.messages.map(msg => {
                    const isMe = msg.senderId === currentUserId
                    return (
                        <div key={msg.id} className={`${styles.message} ${isMe ? styles.sent : styles.received}`}>
                            {msg.type === 'offer' ? (
                                <div className={styles.offerBubble}>
                                    <div className={styles.offerHeader}>CUSTOM OFFER</div>
                                    <div className={styles.offerContent}>
                                        <h3>{msg.offerDetails.description}</h3>
                                        <div className={styles.offerMeta}>
                                            <span>🕒 {msg.offerDetails.deliveryTime} Days Delivery</span>
                                            <span>💲 ${msg.offerDetails.price}</span>
                                        </div>
                                    </div>
                                    <div className={styles.offerActions}>
                                        {isMe ? (
                                            <button className={styles.withdrawBtn} disabled>Offer Sent</button>
                                        ) : (
                                            <button className={styles.acceptBtn} onClick={() => alert('Proceed to checkout logic here')}>Accept Offer</button>
                                        )}
                                    </div>
                                </div>
                            ) : (
                                <div className={styles.bubble}>
                                    {msg.content}
                                </div>
                            )}
                            <span className={styles.time}>
                                {new Date(msg.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                            </span>
                        </div>
                    )
                })}
                <div ref={messagesEndRef} />
            </div>

            {showOfferForm && (
                <div className={styles.offerFormOverlay}>
                    <div className={styles.offerForm}>
                        <h3>Create a Custom Offer</h3>
                        <div className={styles.field}>
                            <label>Description</label>
                            <textarea
                                value={offerDetails.description}
                                onChange={(e) => setOfferDetails({ ...offerDetails, description: e.target.value })}
                                placeholder="I will do..."
                            />
                        </div>
                        <div className={styles.row}>
                            <div className={styles.field}>
                                <label>Price ($)</label>
                                <input
                                    type="number"
                                    value={offerDetails.price}
                                    onChange={(e) => setOfferDetails({ ...offerDetails, price: e.target.value })}
                                />
                            </div>
                            <div className={styles.field}>
                                <label>Delivery (Days)</label>
                                <input
                                    type="number"
                                    value={offerDetails.deliveryTime}
                                    onChange={(e) => setOfferDetails({ ...offerDetails, deliveryTime: e.target.value })}
                                />
                            </div>
                        </div>
                        <div className={styles.formActions}>
                            <button onClick={() => setShowOfferForm(false)} className={styles.cancelBtn}>Cancel</button>
                            <button onClick={handleSendOffer} className={styles.submitBtn}>Send Offer</button>
                        </div>
                    </div>
                </div>
            )}

            <div className={styles.inputWrapper}>
                <button
                    type="button"
                    className={styles.offerBtn}
                    onClick={() => setShowOfferForm(true)}
                    title="Create Custom Offer"
                >
                    + Offer
                </button>
                <form onSubmit={handleSubmit} className={styles.inputArea}>
                    <input
                        type="text"
                        value={newMessage}
                        onChange={(e) => setNewMessage(e.target.value)}
                        placeholder="Type a message..."
                        className={styles.input}
                    />
                    <button type="submit" className={styles.sendBtn} disabled={!newMessage.trim()}>
                        Send
                    </button>
                </form>
            </div>
        </div>
    )
}
