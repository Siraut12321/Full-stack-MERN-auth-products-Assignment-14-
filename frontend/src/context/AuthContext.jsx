import { createContext, useState, useEffect, useCallback, useContext } from 'react'
import axios from 'axios'

export const AuthContext = createContext()

const API_URL = 'http://localhost:8000/api'

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [token, setToken] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState(null)

  // Check if user is logged in on mount (persist login on refresh)
  useEffect(() => {
    const storedToken = localStorage.getItem('token')
    if (storedToken) {
      setToken(storedToken)
      // Optionally verify token with backend
      verifyToken(storedToken)
    } else {
      setIsLoading(false)
    }
  }, [])

  // Verify token validity
  const verifyToken = async (authToken) => {
    try {
      const response = await axios.get(`${API_URL}/auth/me`, {
        headers: { Authorization: `Bearer ${authToken}` },
      })
      setUser(response.data.user || response.data)
      setIsLoading(false)
    } catch (err) {
      // Token invalid or expired
      localStorage.removeItem('token')
      setToken(null)
      setUser(null)
      setIsLoading(false)
    }
  }

  // Register user
  const register = useCallback(async (name, email, password) => {
    try {
      setIsLoading(true)
      setError(null)

      const response = await axios.post(`${API_URL}/auth/register`, {
        name,
        email,
        password,
      })

      setIsLoading(false)
      return response.data
    } catch (err) {
      const errorMessage = err.response?.data?.message || 'Registration failed'
      setError(errorMessage)
      setIsLoading(false)
      throw err
    }
  }, [])

  // Login user
  const login = useCallback(async (email, password) => {
    try {
      setIsLoading(true)
      setError(null)

      const response = await axios.post(`${API_URL}/auth/login`, {
        email,
        password,
      })

      const { token: authToken, user: userData } = response.data

      // Save token to localStorage
      localStorage.setItem('token', authToken)
      setToken(authToken)
      setUser(userData)
      setIsLoading(false)

      return response.data
    } catch (err) {
      const errorMessage = err.response?.data?.message || 'Login failed'
      setError(errorMessage)
      setIsLoading(false)
      throw err
    }
  }, [])

  // Logout user
  const logout = useCallback(() => {
    localStorage.removeItem('token')
    setToken(null)
    setUser(null)
    setError(null)
  }, [])

  // Clear error
  const clearError = useCallback(() => {
    setError(null)
  }, [])

  const value = {
    user,
    token,
    isLoading,
    error,
    register,
    login,
    logout,
    clearError,
    isAuthenticated: !!token,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

// Custom hook to use auth context
export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider')
  }
  return context
}
