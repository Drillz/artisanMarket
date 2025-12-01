'use client'

import { createContext, useContext, useState, useEffect } from 'react'

const OrderContext = createContext()

export function OrderProvider({ children }) {
    const [orders, setOrders] = useState([])

    useEffect(() => {
        const storedOrders = localStorage.getItem('orders')
        if (storedOrders) {
            setOrders(JSON.parse(storedOrders))
        }
    }, [])

    const createOrder = (service, buyer) => {
        const newOrder = {
            id: 'ORD-' + Date.now(),
            serviceId: service.id,
            serviceTitle: service.title,
            buyerId: buyer.id,
            sellerId: service.sellerId,
            price: service.price,
            status: 'In Progress',
            createdAt: new Date().toISOString(),
            deliveryDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString() // Mock 3 days delivery
        }
        const updatedOrders = [newOrder, ...orders]
        setOrders(updatedOrders)
        localStorage.setItem('orders', JSON.stringify(updatedOrders))
        return newOrder
    }

    const getOrdersByBuyer = (buyerId) => {
        return orders.filter(o => o.buyerId === buyerId)
    }

    const getOrdersBySeller = (sellerId) => {
        return orders.filter(o => o.sellerId === sellerId)
    }

    const updateOrderStatus = (orderId, newStatus) => {
        const updatedOrders = orders.map(order =>
            order.id === orderId
                ? { ...order, status: newStatus, updatedAt: new Date().toISOString() }
                : order
        )
        setOrders(updatedOrders)
        localStorage.setItem('orders', JSON.stringify(updatedOrders))
    }

    return (
        <OrderContext.Provider value={{ orders, createOrder, getOrdersByBuyer, getOrdersBySeller, updateOrderStatus }}>
            {children}
        </OrderContext.Provider>
    )
}

export function useOrder() {
    return useContext(OrderContext)
}
