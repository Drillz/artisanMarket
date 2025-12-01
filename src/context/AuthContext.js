'use client'

import { createContext, useContext, useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { SessionProvider, useSession, signIn, signOut } from 'next-auth/react'

const AuthContext = createContext()

function AuthProviderContent({ children }) {
    const { data: session, status } = useSession()
    const router = useRouter()
    const [user, setUser] = useState(null)

    useEffect(() => {
        if (session?.user) {
            setUser(session.user)
        } else {
            setUser(null)
        }
    }, [session])

    const login = async (email, password) => {
        const result = await signIn('credentials', {
            redirect: false,
            email,
            password
        })

        if (result?.error) {
            alert('Invalid credentials')
        } else {
            router.push('/')
            router.refresh()
        }
    }

    const logout = async () => {
        await signOut({ redirect: false })
        setUser(null)
        router.push('/login')
        router.refresh()
    }

    const register = async (name, email, password, role = 'BUYER') => {
        try {
            const res = await fetch('/api/register', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ name, email, password, role })
            })

            if (res.ok) {
                // Auto login after register
                await login(email, password)
            } else {
                const data = await res.json()
                alert(data.message || 'Registration failed')
            }
        } catch (error) {
            console.error('Registration error:', error)
            alert('An error occurred during registration')
        }
    }

    return (
        <AuthContext.Provider value={{ user, login, logout, register, isLoading: status === 'loading' }}>
            {children}
        </AuthContext.Provider>
    )
}

export function AuthProvider({ children }) {
    return (
        <SessionProvider>
            <AuthProviderContent>{children}</AuthProviderContent>
        </SessionProvider>
    )
}

export function useAuth() {
    return useContext(AuthContext)
}
