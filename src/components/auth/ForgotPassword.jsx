import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { Mail, ArrowLeft, MapPin } from 'lucide-react'
import { useAuth } from '../../firebase/AuthProvider'

const ForgotPassword = () => {
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)
  const { resetPassword } = useAuth()

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    try {
      setMessage('')
      setLoading(true)
      await resetPassword(email)
      setMessage('Check your inbox for password reset instructions')
    } catch (error) {
      console.error('Password reset error:', error)
      setMessage('Failed to reset password. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-vintage-cream flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        {/* Header */}
        <div className="text-center">
          <Link to="/" className="flex justify-center items-center space-x-2 mb-6">
            <MapPin className="h-10 w-10 text-vintage-brown" />
            <span className="font-display text-3xl text-vintage-brown font-bold">
              Heritage Explorer
            </span>
          </Link>
          <h2 className="font-display text-3xl font-bold text-vintage-dark-brown">
            Reset Password
          </h2>
          <p className="mt-2 text-vintage-brown">
            Enter your email to receive reset instructions
          </p>
        </div>

        {/* Success/Error Message */}
        {message && (
          <div className={`px-4 py-3 rounded-lg ${
            message.includes('Check your inbox') 
              ? 'bg-green-50 border border-green-200 text-green-700'
              : 'bg-red-50 border border-red-200 text-red-700'
          }`}>
            {message}
          </div>
        )}

        {/* Reset Form */}
        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          <div>
            <label htmlFor="email" className="sr-only">
              Email address
            </label>
            <div className="relative">
              <Mail className="absolute left-3 top-3 h-5 w-5 text-vintage-brown" />
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="pl-10 pr-4 py-3 w-full border-2 border-vintage-beige rounded-lg bg-white text-vintage-dark-brown placeholder-vintage-brown focus:outline-none focus:border-vintage-brown"
                placeholder="Enter your email address"
              />
            </div>
          </div>

          <div>
            <button
              type="submit"
              disabled={loading}
              className="vintage-button w-full py-3 px-4 rounded-lg text-white font-medium hover:transform hover:scale-105 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Sending...' : 'Send Reset Instructions'}
            </button>
          </div>

          {/* Back to Sign In */}
          <div className="text-center">
            <Link
              to="/signin"
              className="inline-flex items-center font-medium text-vintage-brown hover:text-vintage-dark-brown"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Sign In
            </Link>
          </div>
        </form>
      </div>
    </div>
  )
}

export default ForgotPassword