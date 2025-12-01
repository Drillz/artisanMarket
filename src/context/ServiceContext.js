'use client'

import { createContext, useContext, useState, useEffect } from 'react'

const ServiceContext = createContext()

const INITIAL_SERVICES = [
    {
        id: 1,
        title: 'I will design a modern minimalist logo for your business',
        sellerName: 'design_pro',
        sellerId: 'user_1',
        category: 'Graphics & Design',
        rating: 4.9,
        reviewCount: 120,
        price: 45,
        color: '#3b82f6',
        description: 'I will design a professional and unique logo for your brand.',
        deliveryTime: 3,
        images: ['https://images.unsplash.com/photo-1626785774573-4b799314346d?w=800&auto=format&fit=crop&q=60', 'https://images.unsplash.com/photo-1626785774625-ddcddc3445e9?w=800&auto=format&fit=crop&q=60']
    },
    {
        id: 2,
        title: 'I will fix your leaking pipes and plumbing issues',
        sellerName: 'mario_plumber',
        sellerId: 'user_2',
        category: 'Home Services',
        rating: 5.0,
        reviewCount: 85,
        price: 80,
        color: '#ef4444',
        description: 'Professional plumbing services for your home.',
        deliveryTime: 1
    },
    {
        id: 3,
        title: 'I will write SEO optimized content for your blog',
        sellerName: 'writer_jane',
        sellerId: 'user_3',
        category: 'Writing & Translation',
        rating: 4.8,
        reviewCount: 230,
        price: 30,
        color: '#10b981',
        description: 'High quality SEO content to boost your rankings.',
        deliveryTime: 2
    },
    {
        id: 4,
        title: 'I will build a responsive website using React',
        sellerName: 'dev_mike',
        sellerId: 'user_4',
        category: 'Programming & Tech',
        rating: 4.9,
        reviewCount: 50,
        price: 250,
        color: '#8b5cf6',
        description: 'Full stack web development using modern technologies.',
        deliveryTime: 14
    },
    {
        id: 5,
        title: 'I will create custom furniture for your home',
        sellerName: 'wood_master',
        sellerId: 'user_5',
        category: 'Home Services',
        rating: 5.0,
        reviewCount: 15,
        price: 400,
        color: '#f59e0b',
        description: 'Handcrafted furniture made to order.',
        deliveryTime: 21
    },
    {
        id: 6,
        title: 'I will edit your youtube videos professionally',
        sellerName: 'video_guru',
        sellerId: 'user_6',
        category: 'Video & Animation',
        rating: 4.7,
        reviewCount: 300,
        price: 60,
        color: '#ec4899',
        description: 'Professional video editing for content creators.',
        deliveryTime: 5
    },
]

export function ServiceProvider({ children }) {
    const [services, setServices] = useState(INITIAL_SERVICES)

    useEffect(() => {
        const initializeServices = () => {
            const storedServices = localStorage.getItem('services')
            if (storedServices) {
                try {
                    setServices(JSON.parse(storedServices))
                } catch (error) {
                    // If parsing fails, use initial services
                    localStorage.setItem('services', JSON.stringify(INITIAL_SERVICES))
                }
            } else {
                // Initialize with mock data if empty
                localStorage.setItem('services', JSON.stringify(INITIAL_SERVICES))
            }
        }

        initializeServices()
    }, [])

    const addService = (service) => {
        const newService = {
            ...service,
            id: Date.now(),
            rating: 0,
            reviewCount: 0,
            deliveryTime: service.deliveryTime || 3, // Default to 3 days if not provided
            color: '#' + Math.floor(Math.random() * 16777215).toString(16) // Random color
        }

        const updatedServices = [newService, ...services]
        setServices(updatedServices)
        localStorage.setItem('services', JSON.stringify(updatedServices))

        return newService
    }

    const getServiceById = (id) => {
        return services.find(s => s.id == id)
    }

    const getServicesBySeller = (sellerId) => {
        return services.filter(s => s.sellerId === sellerId)
    }

    return (
        <ServiceContext.Provider value={{ services, addService, getServiceById, getServicesBySeller }}>
            {children}
        </ServiceContext.Provider>
    )
}

export function useService() {
    return useContext(ServiceContext)
}
