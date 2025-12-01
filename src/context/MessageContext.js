'use client'

import { createContext, useContext, useState, useEffect } from 'react'
import { useAuth } from './AuthContext'

const MessageContext = createContext()

export function MessageProvider({ children }) {
    const { user } = useAuth()
    const [conversations, setConversations] = useState([])

    useEffect(() => {
        const initializeConversations = () => {
            const storedConversations = localStorage.getItem('conversations')
            if (storedConversations) {
                setConversations(JSON.parse(storedConversations))
            } else {
                // Mock initial conversations
                const initialConversations = [
                    {
                        id: 'conv-1',
                        participants: ['user-1', 'user-2'], // Assuming current user is user-1
                        participantNames: { 'user-1': 'Me', 'user-2': 'Jane Doe' },
                        lastMessage: 'Hi, I have a question about your service.',
                        updatedAt: new Date(Date.now() - 3600000).toISOString(), // 1 hour ago
                        messages: [
                            {
                                id: 'msg-1',
                                senderId: 'user-2',
                                content: 'Hi, I have a question about your service.',
                                createdAt: new Date(Date.now() - 3600000).toISOString()
                            }
                        ],
                        unreadCount: 1
                    }
                ]
                setConversations(initialConversations)
                localStorage.setItem('conversations', JSON.stringify(initialConversations))
            }
        }

        initializeConversations()
    }, [])

    const getConversations = (userId) => {
        return conversations.filter(c => c.participants.includes(userId))
            .sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt))
    }

    const sendMessage = (conversationId, content, senderId, type = 'text', offerDetails = null) => {
        const updatedConversations = conversations.map(c => {
            if (c.id === conversationId) {
                const newMessage = {
                    id: 'msg-' + Date.now(),
                    senderId,
                    content,
                    type,
                    offerDetails,
                    createdAt: new Date().toISOString()
                }
                return {
                    ...c,
                    lastMessage: type === 'offer' ? 'Custom Offer' : content,
                    updatedAt: new Date().toISOString(),
                    messages: [...c.messages, newMessage],
                    unreadCount: c.participants.find(p => p !== senderId) === user?.id ? c.unreadCount : c.unreadCount
                }
            }
            return c
        })
        setConversations(updatedConversations)
        localStorage.setItem('conversations', JSON.stringify(updatedConversations))
    }

    const markAsRead = (conversationId) => {
        const updatedConversations = conversations.map(c =>
            c.id === conversationId ? { ...c, unreadCount: 0 } : c
        )
        setConversations(updatedConversations)
        localStorage.setItem('conversations', JSON.stringify(updatedConversations))
    }

    return (
        <MessageContext.Provider value={{ conversations, getConversations, sendMessage, markAsRead }}>
            {children}
        </MessageContext.Provider>
    )
}

export function useMessage() {
    return useContext(MessageContext)
}
