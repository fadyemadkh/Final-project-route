import { createContext, useContext, useState, useEffect } from 'react'
import { login as apiLogin, signup as apiSignup } from '../services/api'

const AuthContext = createContext()

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

const AUTH_STORAGE_KEY = 'shopMartAuth'

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [token, setToken] = useState(null)
  const [isLoading, setIsLoading] = useState(true)

  // Load auth from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem(AUTH_STORAGE_KEY)
    if (stored) {
      try {
        const { user: savedUser, token: savedToken } = JSON.parse(stored)
        if (savedUser && savedToken) {
          setUser(savedUser)
          setToken(savedToken)
        }
      } catch (err) {
        localStorage.removeItem(AUTH_STORAGE_KEY)
      }
    }
    setIsLoading(false)
  }, [])

  // Save auth to localStorage when it changes
  const saveAuth = (userData, authToken) => {
    const authData = { user: userData, token: authToken }
    localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(authData))
    setUser(userData)
    setToken(authToken)
  }

  const clearAuth = () => {
    localStorage.removeItem(AUTH_STORAGE_KEY)
    setUser(null)
    setToken(null)
  }

  /**
   * Login user with email and password
   * @param {Object} credentials - { email, password }
   */
  const login = async (email, password) => {
  const data = await apiLogin(email, password)
  saveAuth(data.user, data.token)
  return data
}


  /**
   * Register new user
   * @param {Object} userData - { name, email, password, rePassword }
   */
  const signup = async (userData) => {
    const data = await apiSignup(userData)
    saveAuth(data.user, data.token)
    return data
  }

  /**
   * Logout user
   */
  const logout = () => {
    clearAuth()
  }

  const value = {
    user,
    token,
    isLoading,
    isAuthenticated: !!token,
    login,
    signup,
    logout,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
