'use client'

import { useState, useEffect, Suspense } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { useAuth } from '@/context/AuthContext'
import { useMessage } from '@/context/MessageContext'
import MessageThread from '@/components/MessageThread'
import styles from './page.module.css'

function MessagesContent() {
    const { user } = useAuth()
    const { getConversations, sendMessage, markAsRead } = useMessage()
    const router = useRouter()
    const searchParams = useSearchParams()

    const [conversations, setConversations] = useState([])
    const [selectedConversationId, setSelectedConversationId] = useState(null)

    useEffect(() => {
        if (!user) {
            router.push('/login')
            return
        }

        const userConversations = getConversations(user.id)
        setConversations(userConversations)

        // Select conversation from URL or first one
        const conversationIdFromUrl = searchParams.get('id')
        if (conversationIdFromUrl) {
            setSelectedConversationId(conversationIdFromUrl)
        } else if (userConversations.length > 0 && !selectedConversationId) {
            setSelectedConversationId(userConversations[0].id)
        }
    }, [user, getConversations, searchParams])

    useEffect(() => {
        if (selectedConversationId) {
            markAsRead(selectedConversationId)
        }
    }, [selectedConversationId, markAsRead])

    const handleSelectConversation = (id) => {
        setSelectedConversationId(id)
        router.push(`/messages?id=${id}`, { scroll: false })
    }

    const handleSendMessage = (conversationId, content, senderId) => {
        sendMessage(conversationId, content, senderId)
        // Refresh conversations to update last message and order
        setConversations(getConversations(user.id))
    }

    if (!user) return null

    const selectedConversation = conversations.find(c => c.id === selectedConversationId)

    return (
        <main className={styles.main}>
            <div className="container">
                <div className={styles.layout}>
                    <div className={styles.sidebar}>
                        <h1 className={styles.title}>Messages</h1>
                        <div className={styles.conversationList}>
                            {conversations.length === 0 ? (
                                <p className={styles.emptyState}>No messages yet.</p>
                            ) : (
                                conversations.map(conv => (
                                    <div
                                        key={conv.id}
                                        className={`${styles.conversationItem} ${selectedConversationId === conv.id ? styles.active : ''}`}
                                        onClick={() => handleSelectConversation(conv.id)}
                                    >
                                        <div className={styles.avatar}>
                                            {conv.participantNames[conv.participants.find(p => p !== user.id)][0]}
                                        </div>
                                        <div className={styles.convInfo}>
                                            <div className={styles.convHeader}>
                                                <span className={styles.participantName}>
                                                    {conv.participantNames[conv.participants.find(p => p !== user.id)]}
                                                </span>
                                                <span className={styles.timestamp}>
                                                    {new Date(conv.updatedAt).toLocaleDateString()}
                                                </span>
                                            </div>
                                            <p className={`${styles.lastMessage} ${conv.unreadCount > 0 ? styles.unread : ''}`}>
                                                {conv.lastMessage}
                                            </p>
                                        </div>
                                        {conv.unreadCount > 0 && (
                                            <div className={styles.badge}>{conv.unreadCount}</div>
                                        )}
                                    </div>
                                ))
                            )}
                        </div>
                    </div>

                    <div className={styles.content}>
                        {selectedConversation ? (
                            <div className={styles.threadWrapper}>
                                <div className={styles.threadHeader}>
                                    <h2>{selectedConversation.participantNames[selectedConversation.participants.find(p => p !== user.id)]}</h2>
                                </div>
                                <MessageThread
                                    conversation={selectedConversation}
                                    currentUserId={user.id}
                                    onSendMessage={handleSendMessage}
                                />
                            </div>
                        ) : (
                            <div className={styles.noSelection}>
                                <p>Select a conversation to start messaging</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </main>
    )
}

export default function MessagesPage() {
    return (
        <Suspense fallback={<div className="container" style={{ padding: '2rem' }}>Loading messages...</div>}>
            <MessagesContent />
        </Suspense>
    )
}
