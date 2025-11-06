import React, { useState, useEffect } from 'react'
import { MapPin, Camera, Send, Star, Eye } from 'lucide-react'

const HiddenGems = () => {
  const [hiddenGems, setHiddenGems] = useState([])
  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    location: '',
    description: '',
    image: null
  })

  // Mock data - replace with Firebase data
  const mockGems = [
    {
      id: 1,
      name: 'Chandragupta Cave Temple',
      location: 'Bihar',
      description: 'A hidden cave temple with ancient rock carvings dating back to the Mauryan period.',
      submittedBy: 'TravelExplorer23',
      approved: true,
      rating: 4.5,
      views: 127
    },
    {
      id: 2,
      name: 'Forgotten Step Well',
      location: 'Rajasthan',
      description: 'An abandoned stepwell with intricate carvings, untouched by commercial tourism.',
      submittedBy: 'HeritageHunter',
      approved: true,
      rating: 4.7,
      views: 89
    },
    {
      id: 3,
      name: 'Village Temple Complex',
      location: 'Tamil Nadu',
      description: 'A cluster of 7th-century temples in a remote village, maintained by locals.',
      submittedBy: 'SouthIndiaLover',
      approved: true,
      rating: 4.6,
      views: 156
    }
  ]

  useEffect(() => {
    // Simulate fetching data from Firebase
    setHiddenGems(mockGems)
  }, [])

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const handleImageUpload = (e) => {
    const file = e.target.files[0]
    if (file) {
      setFormData(prev => ({
        ...prev,
        image: file
      }))
    }
  }

  const submitGem = async (e) => {
    e.preventDefault()
    
    try {
      // Here you would upload image to Firebase Storage
      // and save gem data to Firestore
      console.log('Submitting hidden gem:', formData)
      
      // Reset form
      setFormData({
        name: '',
        location: '',
        description: '',
        image: null
      })
      setShowForm(false)
      
      // Show success message
      alert('Thank you! Your hidden gem has been submitted for review.')
    } catch (error) {
      console.error('Error submitting gem:', error)
      alert('Error submitting gem. Please try again.')
    }
  }

  return (
    <div className="min-h-screen bg-vintage-cream py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="vintage-heading text-4xl md:text-5xl font-bold text-vintage-dark-brown mb-4">
            Hidden Gems
          </h1>
          <p className="text-lg text-vintage-dark-brown max-w-2xl mx-auto mb-8">
            Discover and share India's lesser-known cultural treasures that deserve recognition.
          </p>
          
          <button
            onClick={() => setShowForm(!showForm)}
            className="vintage-button px-6 py-3 rounded-full text-white font-medium hover:transform hover:scale-105 transition-all duration-200 flex items-center space-x-2 mx-auto"
          >
            <Camera className="h-5 w-5" />
            <span>Share a Hidden Gem</span>
          </button>
        </div>

        {/* Submission Form */}
        {showForm && (
          <div className="vintage-card rounded-lg p-6 mb-8">
            <h2 className="vintage-heading text-2xl font-semibold text-vintage-dark-brown mb-6">
              Submit a Hidden Gem
            </h2>
            
            <form onSubmit={submitGem} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-vintage-dark-brown mb-2">
                    Spot Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => handleInputChange('name', e.target.value)}
                    placeholder="Enter the name of the place"
                    className="w-full px-4 py-2 border-2 border-vintage-beige rounded-lg focus:outline-none focus:border-vintage-brown"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-vintage-dark-brown mb-2">
                    Location *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.location}
                    onChange={(e) => handleInputChange('location', e.target.value)}
                    placeholder="City, State"
                    className="w-full px-4 py-2 border-2 border-vintage-beige rounded-lg focus:outline-none focus:border-vintage-brown"
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-vintage-dark-brown mb-2">
                  Description *
                </label>
                <textarea
                  required
                  rows={4}
                  value={formData.description}
                  onChange={(e) => handleInputChange('description', e.target.value)}
                  placeholder="Describe what makes this place special, its history, significance, or unique features..."
                  className="w-full px-4 py-2 border-2 border-vintage-beige rounded-lg focus:outline-none focus:border-vintage-brown"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-vintage-dark-brown mb-2">
                  Upload Image (optional)
                </label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="w-full px-4 py-2 border-2 border-vintage-beige rounded-lg focus:outline-none focus:border-vintage-brown"
                />
                <p className="text-sm text-vintage-brown mt-1">
                  Upload a photo that showcases the beauty or significance of this place.
                </p>
              </div>
              
              <div className="flex space-x-4">
                <button
                  type="submit"
                  className="vintage-button px-6 py-3 rounded-lg text-white font-medium hover:transform hover:scale-105 transition-all duration-200 flex items-center space-x-2"
                >
                  <Send className="h-4 w-4" />
                  <span>Submit for Review</span>
                </button>
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="px-6 py-3 rounded-lg border-2 border-vintage-brown text-vintage-brown font-medium hover:bg-vintage-brown hover:text-white transition-all duration-200"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Featured Hidden Gems */}
        <div className="mb-12">
          <h2 className="vintage-heading text-3xl font-bold text-vintage-dark-brown mb-8 text-center">
            Community Discoveries
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {hiddenGems.map((gem) => (
              <div key={gem.id} className="vintage-card rounded-lg overflow-hidden group hover:transform hover:scale-105 transition-all duration-300">
                {/* Image Placeholder */}
                <div className="relative h-48 bg-vintage-beige">
                  <div className="absolute inset-0 flex items-center justify-center text-vintage-brown">
                    <Camera className="h-12 w-12" />
                  </div>
                  <div className="absolute top-4 right-4 bg-white px-2 py-1 rounded-full flex items-center space-x-1">
                    <Star className="h-4 w-4 text-yellow-500 fill-current" />
                    <span className="text-sm font-medium">{gem.rating}</span>
                  </div>
                  <div className="absolute bottom-4 left-4 bg-black bg-opacity-50 text-white px-2 py-1 rounded flex items-center space-x-1">
                    <Eye className="h-3 w-3" />
                    <span className="text-xs">{gem.views}</span>
                  </div>
                </div>
                
                <div className="p-6">
                  <h3 className="vintage-heading text-xl font-semibold text-vintage-dark-brown mb-2">
                    {gem.name}
                  </h3>
                  <div className="flex items-center text-vintage-brown mb-3">
                    <MapPin className="h-4 w-4 mr-1" />
                    <span className="text-sm">{gem.location}</span>
                  </div>
                  <p className="text-vintage-dark-brown mb-4">
                    {gem.description}
                  </p>
                  <div className="text-xs text-vintage-brown">
                    Discovered by <span className="font-medium">{gem.submittedBy}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Top Gems of the Month */}
        <div className="vintage-card rounded-lg p-8 text-center">
          <h2 className="vintage-heading text-2xl font-bold text-vintage-dark-brown mb-4">
            🏆 Top Hidden Gems of November 2025
          </h2>
          <p className="text-vintage-dark-brown mb-6">
            These community-submitted gems have captured the most attention this month.
          </p>
          
          <div className="flex flex-wrap justify-center gap-4">
            {hiddenGems.slice(0, 3).map((gem, index) => (
              <div key={gem.id} className="flex items-center space-x-2 bg-vintage-sepia px-4 py-2 rounded-full">
                <span className="text-vintage-brown font-bold">#{index + 1}</span>
                <span className="text-vintage-dark-brown">{gem.name}</span>
                <div className="flex items-center space-x-1">
                  <Eye className="h-3 w-3 text-vintage-brown" />
                  <span className="text-xs text-vintage-brown">{gem.views}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default HiddenGems