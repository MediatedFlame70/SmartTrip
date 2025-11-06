import React, { createContext, useContext, useEffect, useState } from 'react'
import { AuthService } from './authService'

const AuthContext = createContext()

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null)
  const [userProfile, setUserProfile] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [visitedPlaceIds, setVisitedPlaceIds] = useState([])

  // Sign up with email and password
  const signUp = async (email, password, displayName) => {
    setLoading(true)
    setError(null)
    try {
      const user = await AuthService.signUpWithEmailAndPassword(email, password, displayName)
      return user
    } catch (error) {
      const errorMessage = error.message || 'An error occurred during sign up. Please try again.'
      setError(errorMessage)
      throw error
    } finally {
      setLoading(false)
    }
  }

  // Sign in with email and password
  const signIn = async (email, password) => {
    console.log('Attempting sign in with:', email)
    setLoading(true)
    setError(null)
    try {
      const user = await AuthService.signInWithEmailAndPassword(email, password)
      console.log('Sign in successful:', user)
      // Clear any errors on successful sign in
      setError(null)
      return user
    } catch (error) {
      console.error('Sign in error:', error)
      // Provide user-friendly error messages
      let errorMessage = 'An error occurred during sign in. Please try again.'
      if (error.code === 'auth/user-not-found') {
        errorMessage = 'No account found with this email. Please sign up first.'
      } else if (error.code === 'auth/wrong-password') {
        errorMessage = 'Incorrect password. Please try again or reset your password.'
      } else if (error.code === 'auth/invalid-email') {
        errorMessage = 'Please enter a valid email address.'
      } else if (error.code === 'auth/invalid-credential') {
        errorMessage = 'Invalid email or password. Please try again.'
      } else if (error.code === 'permission-denied' || error.code === 'permissions-error') {
        // Don't show Firestore permission errors as auth errors
        errorMessage = 'Sign in successful, but some features may be limited. Please contact support if issues persist.'
      } else if (error.message) {
        errorMessage = error.message
      }
      setError(errorMessage)
      throw error
    } finally {
      setLoading(false)
    }
  }

  // Sign in with Google
  const signInWithGoogle = async () => {
    setLoading(true)
    setError(null)
    try {
      const user = await AuthService.signInWithGoogle()
      return user
    } catch (error) {
      const errorMessage = error.message || 'An error occurred during Google sign in. Please try again.'
      setError(errorMessage)
      throw error
    } finally {
      setLoading(false)
    }
  }

  // Sign in with Facebook
  const signInWithFacebook = async () => {
    setLoading(true)
    setError(null)
    try {
      const user = await AuthService.signInWithFacebook()
      return user
    } catch (error) {
      const errorMessage = error.message || 'An error occurred during Facebook sign in. Please try again.'
      setError(errorMessage)
      throw error
    } finally {
      setLoading(false)
    }
  }

  // Sign out
  const signOut = async () => {
    setLoading(true)
    setError(null)
    try {
      await AuthService.signOut()
      setCurrentUser(null)
      setUserProfile(null)
    } catch (error) {
      setError(error.message)
      throw error
    } finally {
      setLoading(false)
    }
  }

  // Reset password
  const resetPassword = async (email) => {
    setError(null)
    try {
      await AuthService.resetPassword(email)
    } catch (error) {
      setError(error.message)
      throw error
    }
  }

  // Update profile
  const updateProfile = async (updates) => {
    setError(null)
    try {
      await AuthService.updateUserProfile(updates)
      // Refresh user profile
      if (currentUser) {
        const profile = await AuthService.getUserProfile(currentUser.uid)
        setUserProfile(profile)
      }
    } catch (error) {
      setError(error.message)
      throw error
    }
  }

  // Fetch user profile
  const fetchUserProfile = async (uid) => {
    try {
      const profile = await AuthService.getUserProfile(uid)
      setUserProfile(profile)
      // Also pull visited places
      try {
        const visited = await AuthService.getVisitedPlaces(uid)
        setVisitedPlaceIds(visited)
      } catch (e) {
        console.warn('Could not load visited places:', e)
      }
      return profile
    } catch (error) {
      console.error('Error fetching user profile:', error)
      // Don't set error state for Firestore permission errors - they're not auth errors
      // Only log them for debugging
      if (error.code !== 'permission-denied' && error.code !== 'permissions-error') {
        // Only set error for non-permission Firestore errors
        console.warn('Non-permission error fetching profile:', error)
      }
      // Return null instead of throwing to allow app to continue
      return null
    }
  }

  useEffect(() => {
    console.log('Setting up auth state listener...')
    const unsubscribe = AuthService.onAuthStateChanged(async (user) => {
      console.log('Auth state changed:', user ? `User: ${user.email}` : 'No user')
      setCurrentUser(user)
      // Clear any previous errors when auth state changes
      setError(null)
      if (user) {
        // Fetch user profile from Firestore (don't block on errors)
        console.log('Fetching user profile for:', user.uid)
        try {
          const profile = await AuthService.getUserProfile(user.uid)
          if (profile) {
            setUserProfile(profile)
            try {
              const visited = await AuthService.getVisitedPlaces(user.uid)
              setVisitedPlaceIds(visited)
            } catch (e) {
              console.warn('Could not load visited places:', e)
            }
          } else {
            // Profile doesn't exist, try to create one (don't block on errors)
            console.log('User profile not found, creating one...')
            try {
              await AuthService.createUserProfile(user, {
                provider: 'email',
                lastLoginAt: new Date()
              })
              const newProfile = await AuthService.getUserProfile(user.uid)
              if (newProfile) {
                setUserProfile(newProfile)
                try {
                  const visited = await AuthService.getVisitedPlaces(user.uid)
                  setVisitedPlaceIds(visited)
                } catch (e) {
                  console.warn('Could not load visited places:', e)
                }
              }
            } catch (profileError) {
              console.warn('Could not create user profile:', profileError)
              // Don't set error state for Firestore permission errors
              // User can still use the app without a profile
            }
          }
        } catch (error) {
          console.warn('Could not fetch user profile:', error)
          // Don't set error state - profile fetch failures shouldn't block the app
          // Only log for debugging
        }
      } else {
        setUserProfile(null)
        setVisitedPlaceIds([])
        // Clear error when user signs out
        setError(null)
      }
      setLoading(false)
    })

    return unsubscribe
  }, [])

  // Clear error manually
  const clearError = () => {
    setError(null)
  }

  // Toggle visited place and keep local state in sync
  const toggleVisited = async (placeId) => {
    try {
      const nowVisited = await AuthService.toggleVisitedPlace(placeId)
      setVisitedPlaceIds(prev => {
        if (nowVisited) return [...prev, placeId]
        return prev.filter(id => id !== placeId)
      })
      return nowVisited
    } catch (e) {
      setError(e.message)
      throw e
    }
  }

  const value = {
    currentUser,
    userProfile,
    loading,
    error,
    visitedPlaceIds,
    signUp,
    signIn,
    signInWithGoogle,
    signInWithFacebook,
    signOut,
    resetPassword,
    updateProfile,
    fetchUserProfile,
    clearError,
    toggleVisited
  }

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  )
}

export default AuthProvider