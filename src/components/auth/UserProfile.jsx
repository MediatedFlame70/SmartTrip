import React, { useState } from 'react'
import { Navigate } from 'react-router-dom'
import { User, Mail, Settings, LogOut, Edit, Camera } from 'lucide-react'
import { useAuth } from '../../firebase/AuthProvider'

const UserProfile = () => {
  const { currentUser, userProfile, updateProfile, signOut } = useAuth()
  const [isEditing, setIsEditing] = useState(false)
  const [formData, setFormData] = useState({
    displayName: userProfile?.displayName || '',
    email: userProfile?.email || '',
    preferences: userProfile?.preferences || {
      interests: [],
      budgetRange: 'Medium',
      travelStyle: 'Cultural'
    }
  })

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      await updateProfile(formData)
      setIsEditing(false)
      alert('Profile updated successfully!')
    } catch (error) {
      console.error('Error updating profile:', error)
      alert('Failed to update profile. Please try again.')
    }
  }

  const handleSignOut = async () => {
    try {
      await signOut()
    } catch (error) {
      console.error('Error signing out:', error)
    }
  }

  const interestOptions = [
    'Historical Sites', 'Temples & Spirituality', 'Local Cuisine',
    'Art & Culture', 'Nature & Wildlife', 'Architecture',
    'Photography', 'Adventure Sports'
  ]

  const handleInterestToggle = (interest) => {
    const currentInterests = formData.preferences.interests
    const updatedInterests = currentInterests.includes(interest)
      ? currentInterests.filter(i => i !== interest)
      : [...currentInterests, interest]
    
    setFormData({
      ...formData,
      preferences: {
        ...formData.preferences,
        interests: updatedInterests
      }
    })
  }

  if (!currentUser) {
    return <Navigate to="/signin" />
  }

  return (
    <div className="min-h-screen bg-vintage-cream py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="font-display text-4xl font-bold text-vintage-dark-brown mb-2">
            My Profile
          </h1>
          <p className="text-vintage-brown">
            Manage your heritage exploration preferences
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Profile Card */}
          <div className="lg:col-span-1">
            <div className="vintage-card rounded-lg p-6 text-center">
              <div className="relative mb-4">
                <div className="w-24 h-24 bg-vintage-beige rounded-full mx-auto flex items-center justify-center">
                  {currentUser.photoURL ? (
                    <img
                      src={currentUser.photoURL}
                      alt="Profile"
                      className="w-24 h-24 rounded-full object-cover"
                    />
                  ) : (
                    <User className="h-12 w-12 text-vintage-brown" />
                  )}
                </div>
                <button className="absolute bottom-0 right-1/2 transform translate-x-1/2 translate-y-2 bg-vintage-brown text-white p-2 rounded-full hover:bg-vintage-dark-brown transition-colors">
                  <Camera className="h-4 w-4" />
                </button>
              </div>
              
              <h2 className="font-display text-xl font-semibold text-vintage-dark-brown mb-2">
                {currentUser.displayName || 'Heritage Explorer'}
              </h2>
              <p className="text-vintage-brown mb-4">{currentUser.email}</p>
              
              <div className="space-y-2 text-sm text-vintage-brown">
                <div className="flex items-center justify-center">
                  <Mail className="h-4 w-4 mr-2" />
                  Email {currentUser.emailVerified ? 'Verified' : 'Not Verified'}
                </div>
                <div>
                  Member since {new Date(currentUser.metadata.creationTime).toLocaleDateString()}
                </div>
              </div>

              <button
                onClick={handleSignOut}
                className="mt-6 w-full flex items-center justify-center px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
              >
                <LogOut className="h-4 w-4 mr-2" />
                Sign Out
              </button>
            </div>
          </div>

          {/* Profile Details */}
          <div className="lg:col-span-2">
            <div className="vintage-card rounded-lg p-6">
              <div className="flex justify-between items-center mb-6">
                <h3 className="font-display text-2xl font-semibold text-vintage-dark-brown">
                  Profile Information
                </h3>
                <button
                  onClick={() => setIsEditing(!isEditing)}
                  className="flex items-center px-4 py-2 border-2 border-vintage-brown text-vintage-brown rounded-lg hover:bg-vintage-brown hover:text-white transition-colors"
                >
                  <Edit className="h-4 w-4 mr-2" />
                  {isEditing ? 'Cancel' : 'Edit'}
                </button>
              </div>

              {isEditing ? (
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Display Name */}
                  <div>
                    <label className="block text-sm font-medium text-vintage-dark-brown mb-2">
                      Full Name
                    </label>
                    <input
                      type="text"
                      value={formData.displayName}
                      onChange={(e) => setFormData({ ...formData, displayName: e.target.value })}
                      className="w-full px-4 py-2 border-2 border-vintage-beige rounded-lg focus:outline-none focus:border-vintage-brown"
                    />
                  </div>

                  {/* Travel Preferences */}
                  <div>
                    <label className="block text-sm font-medium text-vintage-dark-brown mb-2">
                      Budget Range
                    </label>
                    <select
                      value={formData.preferences.budgetRange}
                      onChange={(e) => setFormData({
                        ...formData,
                        preferences: { ...formData.preferences, budgetRange: e.target.value }
                      })}
                      className="w-full px-4 py-2 border-2 border-vintage-beige rounded-lg focus:outline-none focus:border-vintage-brown"
                    >
                      <option value="Budget">Budget (₹1000-3000/day)</option>
                      <option value="Medium">Medium (₹3000-8000/day)</option>
                      <option value="Luxury">Luxury (₹8000+/day)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-vintage-dark-brown mb-2">
                      Travel Style
                    </label>
                    <select
                      value={formData.preferences.travelStyle}
                      onChange={(e) => setFormData({
                        ...formData,
                        preferences: { ...formData.preferences, travelStyle: e.target.value }
                      })}
                      className="w-full px-4 py-2 border-2 border-vintage-beige rounded-lg focus:outline-none focus:border-vintage-brown"
                    >
                      <option value="Cultural">Cultural Explorer</option>
                      <option value="Adventure">Adventure Seeker</option>
                      <option value="Relaxed">Relaxed Traveler</option>
                      <option value="Photography">Photography Focus</option>
                    </select>
                  </div>

                  {/* Interests */}
                  <div>
                    <label className="block text-sm font-medium text-vintage-dark-brown mb-2">
                      Interests
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      {interestOptions.map((interest) => (
                        <label key={interest} className="flex items-center">
                          <input
                            type="checkbox"
                            checked={formData.preferences.interests.includes(interest)}
                            onChange={() => handleInterestToggle(interest)}
                            className="mr-2 text-vintage-brown focus:ring-vintage-brown"
                          />
                          <span className="text-sm text-vintage-dark-brown">{interest}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  <div className="flex space-x-4">
                    <button
                      type="submit"
                      className="vintage-button px-6 py-2 rounded-lg text-white font-medium hover:transform hover:scale-105 transition-all duration-200"
                    >
                      Save Changes
                    </button>
                    <button
                      type="button"
                      onClick={() => setIsEditing(false)}
                      className="px-6 py-2 border-2 border-vintage-brown text-vintage-brown rounded-lg hover:bg-vintage-brown hover:text-white transition-colors"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              ) : (
                <div className="space-y-6">
                  {/* Display Information */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-medium text-vintage-dark-brown mb-2">Full Name</h4>
                      <p className="text-vintage-brown">{userProfile?.displayName || 'Not set'}</p>
                    </div>
                    <div>
                      <h4 className="font-medium text-vintage-dark-brown mb-2">Email</h4>
                      <p className="text-vintage-brown">{userProfile?.email}</p>
                    </div>
                    <div>
                      <h4 className="font-medium text-vintage-dark-brown mb-2">Budget Range</h4>
                      <p className="text-vintage-brown">{userProfile?.preferences?.budgetRange || 'Medium'}</p>
                    </div>
                    <div>
                      <h4 className="font-medium text-vintage-dark-brown mb-2">Travel Style</h4>
                      <p className="text-vintage-brown">{userProfile?.preferences?.travelStyle || 'Cultural'}</p>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-medium text-vintage-dark-brown mb-2">Interests</h4>
                    <div className="flex flex-wrap gap-2">
                      {userProfile?.preferences?.interests?.length > 0 ? (
                        userProfile.preferences.interests.map((interest) => (
                          <span
                            key={interest}
                            className="px-3 py-1 bg-vintage-sepia text-vintage-brown rounded-full text-sm"
                          >
                            {interest}
                          </span>
                        ))
                      ) : (
                        <p className="text-vintage-brown">No interests selected</p>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default UserProfile