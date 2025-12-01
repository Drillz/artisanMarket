'use client'

import { createContext, useContext, useState, useEffect } from 'react'

const ProfileContext = createContext()

export function ProfileProvider({ children }) {
    const [profiles, setProfiles] = useState([])

    useEffect(() => {
        // Load profiles from localStorage
        const storedProfiles = localStorage.getItem('profiles')
        if (storedProfiles) {
            setProfiles(JSON.parse(storedProfiles))
        }
    }, [])

    const getProfileByUserId = (userId) => {
        return profiles.find(p => p.userId === userId) || null
    }

    const updateProfile = (userId, profileData) => {
        const existingProfile = profiles.find(p => p.userId === userId)

        if (existingProfile) {
            const updatedProfiles = profiles.map(p =>
                p.userId === userId ? { ...p, ...profileData, updatedAt: new Date().toISOString() } : p
            )
            setProfiles(updatedProfiles)
            localStorage.setItem('profiles', JSON.stringify(updatedProfiles))
        } else {
            const newProfile = {
                userId,
                ...profileData,
                createdAt: new Date().toISOString(),
                updatedAt: new Date().toISOString()
            }
            const updatedProfiles = [...profiles, newProfile]
            setProfiles(updatedProfiles)
            localStorage.setItem('profiles', JSON.stringify(updatedProfiles))
        }
    }

    return (
        <ProfileContext.Provider value={{ profiles, getProfileByUserId, updateProfile }}>
            {children}
        </ProfileContext.Provider>
    )
}

export function useProfile() {
    return useContext(ProfileContext)
}
