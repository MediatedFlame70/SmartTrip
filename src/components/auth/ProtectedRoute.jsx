import React from 'react'
import { Navigate } from 'react-router-dom'
import { useAuth } from '../../firebase/AuthProvider'

const ProtectedRoute = ({ children }) => {
  const { currentUser, loading } = useAuth()

  if (loading) {
    return (
      <div className="min-h-screen bg-vintage-cream flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-vintage-brown mx-auto mb-4"></div>
          <p className="text-vintage-brown font-medium">Loading...</p>
        </div>
      </div>
    )
  }

  return currentUser ? children : <Navigate to="/signin" />
}

export default ProtectedRoute