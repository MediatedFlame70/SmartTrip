import React, { useState } from 'react'
import { Calendar, MapPin, Clock, Plus, Trash2, Download, Star, Users, DollarSign } from 'lucide-react'
import { useDestinations, useTripPlanner } from '../hooks/useDestinations'

const TripPlanner = () => {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedTab, setSelectedTab] = useState('destinations') // 'destinations' or 'itinerary'
  
  const { destinations } = useDestinations({ 
    search: searchTerm,
    limit: 20 
  })
  
  const {
    selectedDestinations,
    tripDuration,
    budget,
    addDestination,
    removeDestination,
    setTripDuration,
    setBudget,
    calculateEstimatedCost,
    generateItinerary,
    clearTrip
  } = useTripPlanner()

  const itinerary = generateItinerary

  const handleDownloadItinerary = () => {
    // Implementation for PDF download
    console.log('Downloading itinerary...')
  }

  return (
    <div className="min-h-screen bg-vintage-cream">
      {/* Hero Section */}
      <div className="bg-vintage-brown text-vintage-cream py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="font-display text-4xl md:text-6xl mb-4">
              Plan Your Heritage Journey
            </h1>
            <p className="text-xl md:text-2xl text-vintage-cream/80 max-w-3xl mx-auto">
              Create personalized itineraries with AI-powered recommendations
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Tab Navigation */}
            <div className="bg-white rounded-lg shadow-lg mb-6">
              <div className="border-b border-vintage-beige">
                <nav className="flex">
                  <button
                    onClick={() => setSelectedTab('destinations')}
                    className={`px-6 py-4 text-sm font-medium border-b-2 ${
                      selectedTab === 'destinations'
                        ? 'border-vintage-brown text-vintage-brown'
                        : 'border-transparent text-vintage-brown/60 hover:text-vintage-brown'
                    }`}
                  >
                    Select Destinations
                  </button>
                  <button
                    onClick={() => setSelectedTab('itinerary')}
                    className={`px-6 py-4 text-sm font-medium border-b-2 ${
                      selectedTab === 'itinerary'
                        ? 'border-vintage-brown text-vintage-brown'
                        : 'border-transparent text-vintage-brown/60 hover:text-vintage-brown'
                    }`}
                  >
                    View Itinerary ({selectedDestinations.length})
                  </button>
                </nav>
              </div>

              {selectedTab === 'destinations' && (
                <div className="p-6">
                  {/* Search Destinations */}
                  <div className="mb-6">
                    <div className="relative">
                      <input
                        type="text"
                        placeholder="Search destinations..."
                        className="input-field pl-10 pr-4"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                      />
                      <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-vintage-brown/60 h-5 w-5" />
                    </div>
                  </div>

                  {/* Destinations List */}
                  <div className="space-y-4">
                    {destinations.map((destination) => (
                      <DestinationCard
                        key={destination.id}
                        destination={destination}
                        isSelected={selectedDestinations.some(d => d.id === destination.id)}
                        onAdd={() => addDestination(destination)}
                        onRemove={() => removeDestination(destination.id)}
                      />
                    ))}
                  </div>

                  {destinations.length === 0 && searchTerm && (
                    <div className="text-center py-8">
                      <MapPin className="h-16 w-16 text-vintage-brown/30 mx-auto mb-4" />
                      <p className="text-vintage-brown/60">No destinations found for "{searchTerm}"</p>
                    </div>
                  )}
                </div>
              )}

              {selectedTab === 'itinerary' && (
                <div className="p-6">
                  {selectedDestinations.length > 0 ? (
                    <>
                      {/* Itinerary Header */}
                      <div className="flex justify-between items-center mb-6">
                        <h3 className="font-display text-xl text-vintage-brown">
                          Your Itinerary ({tripDuration} days)
                        </h3>
                        <button
                          onClick={handleDownloadItinerary}
                          className="btn-secondary px-4 py-2 text-sm inline-flex items-center"
                        >
                          <Download className="h-4 w-4 mr-2" />
                          Download PDF
                        </button>
                      </div>

                      {/* Itinerary Timeline */}
                      <div className="space-y-6">
                        {itinerary.map((dayPlan, index) => (
                          <ItineraryDay
                            key={index}
                            dayNumber={index + 1}
                            destination={dayPlan.destination}
                            days={dayPlan.days}
                            places={dayPlan.places}
                            estimatedCost={dayPlan.estimatedCost}
                          />
                        ))}
                      </div>

                      {/* Total Cost */}
                      <div className="mt-8 bg-vintage-beige rounded-lg p-4">
                        <div className="flex justify-between items-center">
                          <span className="font-medium text-vintage-brown">
                            Estimated Total Cost:
                          </span>
                          <span className="font-display text-xl text-vintage-brown">
                            ₹{calculateEstimatedCost.toLocaleString()}
                          </span>
                        </div>
                      </div>
                    </>
                  ) : (
                    <div className="text-center py-12">
                      <Calendar className="h-16 w-16 text-vintage-brown/30 mx-auto mb-4" />
                      <h3 className="text-xl font-medium text-vintage-brown/70 mb-2">
                        No destinations selected
                      </h3>
                      <p className="text-vintage-brown/60">
                        Add destinations to generate your itinerary
                      </p>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Trip Settings */}
            <div className="card">
              <h3 className="font-display text-lg text-vintage-brown mb-4">Trip Settings</h3>
              
              <div className="space-y-4">
                {/* Duration */}
                <div>
                  <label className="block text-sm font-medium text-vintage-brown mb-2">
                    Duration (days)
                  </label>
                  <input
                    type="number"
                    min="1"
                    max="30"
                    value={tripDuration}
                    onChange={(e) => setTripDuration(parseInt(e.target.value) || 1)}
                    className="input-field"
                  />
                </div>

                {/* Budget */}
                <div>
                  <label className="block text-sm font-medium text-vintage-brown mb-2">
                    Budget Range
                  </label>
                  <select
                    value={budget}
                    onChange={(e) => setBudget(e.target.value)}
                    className="input-field"
                  >
                    <option value="budget">Budget (₹2000-3000/day)</option>
                    <option value="midRange">Mid-Range (₹3000-5000/day)</option>
                    <option value="luxury">Luxury (₹5000+/day)</option>
                  </select>
                </div>

                {/* Clear Trip */}
                {selectedDestinations.length > 0 && (
                  <button
                    onClick={clearTrip}
                    className="btn-secondary w-full py-2 text-sm inline-flex items-center justify-center"
                  >
                    <Trash2 className="h-4 w-4 mr-2" />
                    Clear Trip
                  </button>
                )}
              </div>
            </div>

            {/* Selected Destinations Summary */}
            {selectedDestinations.length > 0 && (
              <div className="card">
                <h3 className="font-display text-lg text-vintage-brown mb-4">
                  Selected Destinations ({selectedDestinations.length})
                </h3>
                
                <div className="space-y-3">
                  {selectedDestinations.map((destination) => (
                    <div key={destination.id} className="flex items-center justify-between">
                      <div>
                        <p className="font-medium text-vintage-brown text-sm">{destination.name}</p>
                        <p className="text-vintage-brown/60 text-xs">{destination.state}</p>
                      </div>
                      <button
                        onClick={() => removeDestination(destination.id)}
                        className="text-red-500 hover:text-red-700 p-1"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

// Destination Card Component for Trip Planner
const DestinationCard = ({ destination, isSelected, onAdd, onRemove }) => {
  return (
    <div className={`border-2 rounded-lg p-4 transition-all duration-200 ${
      isSelected ? 'border-vintage-brown bg-vintage-beige/50' : 'border-vintage-beige hover:border-vintage-brown/50'
    }`}>
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-2">
            <img
              src={`https://picsum.photos/60/60?random=${destination.id}`}
              alt={destination.name}
              className="w-12 h-12 rounded-lg object-cover"
            />
            <div>
              <h4 className="font-medium text-vintage-brown">{destination.name}</h4>
              <p className="text-vintage-brown/60 text-sm">{destination.state}</p>
            </div>
          </div>
          
          <p className="text-vintage-brown/70 text-sm mb-3 line-clamp-2">
            {destination.description}
          </p>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center text-sm text-vintage-brown/70">
              <Star className="h-4 w-4 text-yellow-500 fill-current mr-1" />
              <span>{destination.rating}</span>
              <span className="mx-2">•</span>
              <Clock className="h-4 w-4 mr-1" />
              <span>{destination.idealDuration}</span>
            </div>
          </div>
        </div>
        
        <div className="ml-4">
          {isSelected ? (
            <button
              onClick={onRemove}
              className="btn-secondary px-3 py-1 text-sm"
            >
              Remove
            </button>
          ) : (
            <button
              onClick={onAdd}
              className="btn-primary px-3 py-1 text-sm"
            >
              Add
            </button>
          )}
        </div>
      </div>
    </div>
  )
}

// Itinerary Day Component
const ItineraryDay = ({ dayNumber, destination, days, places, estimatedCost }) => {
  return (
    <div className="border-l-4 border-vintage-brown pl-6 relative">
      <div className="absolute -left-2 top-0 w-4 h-4 bg-vintage-brown rounded-full"></div>
      
      <div className="bg-white rounded-lg p-4 shadow-sm">
        <div className="flex justify-between items-start mb-3">
          <div>
            <h4 className="font-display text-lg text-vintage-brown">
              Days {dayNumber}-{dayNumber + days - 1}: {destination.name}
            </h4>
            <p className="text-vintage-brown/60 text-sm">{destination.state}</p>
          </div>
          <span className="bg-vintage-beige text-vintage-brown px-2 py-1 rounded text-sm">
            ₹{estimatedCost.toLocaleString()}
          </span>
        </div>

        <div className="space-y-2">
          <h5 className="font-medium text-vintage-brown text-sm">Places to Visit:</h5>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {places.map((place, index) => (
              <div key={index} className="text-sm text-vintage-brown/70 flex items-center">
                <MapPin className="h-3 w-3 mr-1" />
                <span>{place.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default TripPlanner