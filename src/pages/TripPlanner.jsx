import React, { useState, useEffect } from 'react'
import { Calendar, MapPin, Clock, Plus, Trash2, Download, Star, Users, DollarSign, Save, CheckCircle } from 'lucide-react'
import { useDestinations, useTripPlanner } from '../hooks/useDestinations'
import { useAuth } from '../firebase/AuthProvider'
import { useTripPlannerContext } from '../context/TripPlannerContext'
import { TripService } from '../firebase/tripService'
import CustomSelect from '../components/ui/CustomSelect'
import EnhancedInput from '../components/ui/EnhancedInput'

const TripPlanner = () => {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedTab, setSelectedTab] = useState('destinations') // 'destinations' or 'itinerary'
  const [savingTrip, setSavingTrip] = useState(false)
  const [completingTrip, setCompletingTrip] = useState(false)
  const [savedTripId, setSavedTripId] = useState(null)
  
  const { currentUser, toggleVisited } = useAuth()
  const { pendingDestination, clearPendingDestination } = useTripPlannerContext()
  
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

  // Handle pending destination from Plan Trip button
  useEffect(() => {
    if (pendingDestination) {
      addDestination(pendingDestination)
      setSelectedTab('itinerary')
      clearPendingDestination()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pendingDestination])

  const handleSaveTrip = async () => {
    if (!currentUser) {
      alert('Please sign in to save trips')
      return
    }

    if (selectedDestinations.length === 0) {
      alert('Please add destinations to your trip')
      return
    }

    setSavingTrip(true)
    try {
      const tripData = {
        destinations: selectedDestinations,
        duration: tripDuration,
        budget,
        itinerary: generateItinerary,
        estimatedCost: calculateEstimatedCost
      }

      const savedTrip = await TripService.saveTrip(tripData)
      setSavedTripId(savedTrip.id)
      alert('Trip saved successfully!')
    } catch (error) {
      console.error('Error saving trip:', error)
      alert('Failed to save trip. Please try again.')
    } finally {
      setSavingTrip(false)
    }
  }

  const handleCompleteTrip = async () => {
    if (!currentUser) {
      alert('Please sign in to complete trips')
      return
    }

    if (!savedTripId) {
      alert('Please save the trip first before completing it')
      return
    }

    if (!confirm('Mark this trip as completed? All destinations will be marked as visited.')) {
      return
    }

    setCompletingTrip(true)
    try {
      const destinationIds = await TripService.completeTrip(savedTripId)
      
      // Mark all destinations as visited
      for (const destId of destinationIds) {
        try {
          await toggleVisited(destId)
        } catch (error) {
          console.warn(`Failed to mark ${destId} as visited:`, error)
        }
      }

      alert('Trip completed! All destinations have been marked as visited.')
    } catch (error) {
      console.error('Error completing trip:', error)
      alert('Failed to complete trip. Please try again.')
    } finally {
      setCompletingTrip(false)
    }
  }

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
                      <div className="flex justify-between items-center mb-6 flex-wrap gap-3">
                        <h3 className="font-display text-xl text-vintage-brown">
                          Your Itinerary ({tripDuration} days)
                        </h3>
                        <div className="flex gap-2">
                          {currentUser && (
                            <>
                              <button
                                onClick={handleSaveTrip}
                                disabled={savingTrip || savedTripId}
                                className="btn-primary px-4 py-2 text-sm inline-flex items-center disabled:opacity-50"
                              >
                                <Save className="h-4 w-4 mr-2" />
                                {savedTripId ? 'Saved' : savingTrip ? 'Saving...' : 'Save Trip'}
                              </button>
                              {savedTripId && (
                                <button
                                  onClick={handleCompleteTrip}
                                  disabled={completingTrip}
                                  className="btn-secondary px-4 py-2 text-sm inline-flex items-center disabled:opacity-50"
                                >
                                  <CheckCircle className="h-4 w-4 mr-2" />
                                  {completingTrip ? 'Completing...' : 'Complete Trip'}
                                </button>
                              )}
                            </>
                          )}
                          <button
                            onClick={handleDownloadItinerary}
                            className="btn-secondary px-4 py-2 text-sm inline-flex items-center"
                          >
                            <Download className="h-4 w-4 mr-2" />
                            Download PDF
                          </button>
                        </div>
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
                        <div className="flex justify-between items-center mb-3">
                          <span className="font-medium text-vintage-brown">
                            Estimated Total Cost:
                          </span>
                          <span className="font-semibold text-lg md:text-xl text-vintage-brown tracking-wide">
                            ₹{calculateEstimatedCost.toLocaleString('en-IN')}
                          </span>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-vintage-brown/60">
                            Basic accommodation & food costs
                          </span>
                          <a 
                            href="/budget-planner" 
                            className="inline-flex items-center text-vintage-olive hover:text-vintage-brown transition-colors font-medium"
                          >
                            <DollarSign className="h-4 w-4 mr-1" />
                            Detailed Budget →
                          </a>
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
                  <EnhancedInput
                    type="number"
                    min="1"
                    max="30"
                    value={tripDuration}
                    onChange={(e) => setTripDuration(parseInt(e.target.value) || 1)}
                    icon={Calendar}
                    label="Duration (days)"
                  />
                </div>

                {/* Budget */}
                <div>
                  <label className="block text-sm font-medium text-vintage-brown mb-2">
                    Budget Range
                  </label>
                  <CustomSelect
                    value={budget}
                    onChange={setBudget}
                    icon={DollarSign}
                    options={[
                      { 
                        value: 'budget', 
                        label: 'Budget', 
                        description: '₹2000-3000/day - Economy travel',
                        icon: DollarSign
                      },
                      { 
                        value: 'midRange', 
                        label: 'Mid-Range', 
                        description: '₹3000-5000/day - Comfortable',
                        icon: DollarSign
                      },
                      { 
                        value: 'luxury', 
                        label: 'Luxury', 
                        description: '₹5000+/day - Premium experience',
                        icon: DollarSign
                      }
                    ]}
                    placeholder="Select budget range"
                  />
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
    <div className={`destination-card border-2 rounded-xl p-5 transition-all duration-300 ${
      isSelected 
        ? 'border-vintage-olive bg-gradient-to-br from-vintage-olive/10 to-vintage-beige/30 shadow-lg' 
        : 'border-vintage-beige hover:border-vintage-olive/50 bg-white/50 hover:shadow-xl'
    }`}>
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <div className="flex items-center gap-4 mb-3">
            <div className="relative">
              <img
                src={`https://picsum.photos/60/60?random=${destination.id}`}
                alt={destination.name}
                className="destination-image w-14 h-14 rounded-xl object-cover shadow-md"
              />
              {isSelected && (
                <div className="absolute -top-1 -right-1 w-5 h-5 bg-vintage-olive rounded-full flex items-center justify-center">
                  <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </div>
              )}
            </div>
            <div className="flex-1">
              <h4 className="font-semibold text-vintage-brown text-lg">{destination.name}</h4>
              <p className="text-vintage-brown/70 text-sm">{destination.state}</p>
            </div>
          </div>
          
          <p className="text-vintage-brown/70 text-sm mb-4 line-clamp-2 leading-relaxed">
            {destination.description}
          </p>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4 text-sm text-vintage-brown/70">
              <div className="flex items-center">
                <Star className="h-4 w-4 text-yellow-500 fill-current mr-1" />
                <span className="font-medium">{destination.rating}</span>
              </div>
              <div className="flex items-center">
                <Clock className="h-4 w-4 mr-1" />
                <span>{destination.idealDuration}</span>
              </div>
            </div>
            
            <div className="text-right">
              <div className="text-xs text-vintage-brown/60 mb-1">Cost per day</div>
              <div className="text-sm font-semibold text-vintage-brown">
                {destination.cost[destination.budget] || destination.cost.midRange}
              </div>
            </div>
          </div>
        </div>
        
        <div className="ml-4 self-center">
          {isSelected ? (
            <button
              onClick={onRemove}
              className="btn-secondary px-4 py-2 text-sm flex items-center gap-2 bg-red-50 border-red-200 text-red-600 hover:bg-red-100"
            >
              <Trash2 className="h-4 w-4" />
              Remove
            </button>
          ) : (
            <button
              onClick={onAdd}
              className="btn-primary px-4 py-2 text-sm flex items-center gap-2"
            >
              <Plus className="h-4 w-4" />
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
          <span className="bg-vintage-beige text-vintage-brown px-2 py-1 rounded text-xs md:text-sm font-semibold tracking-wide">
            ₹{estimatedCost.toLocaleString('en-IN')}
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