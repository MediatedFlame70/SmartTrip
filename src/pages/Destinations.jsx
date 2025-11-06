import React, { useState } from 'react'
import { Search, Filter, MapPin, Calendar, Star, Clock, Heart } from 'lucide-react'
import { useDestinations, useRegions } from '../hooks/useDestinations'
import { useAuth } from '../firebase/AuthProvider'
import DestinationDetailsModal from '../components/DestinationDetailsModal'
import { useTripPlannerContext } from '../context/TripPlannerContext'
import CustomSelect from '../components/ui/CustomSelect'
import EnhancedInput from '../components/ui/EnhancedInput'

const Destinations = () => {
  const [filters, setFilters] = useState({
    region: 'All',
    type: 'All',
    search: '',
    minRating: 0
  })

  const { destinations, loading, error } = useDestinations(filters)
  const { currentUser, visitedPlaceIds, toggleVisited } = useAuth()
  const { regions } = useRegions()
  const { addToTripPlanner } = useTripPlannerContext()
  const [selectedDestination, setSelectedDestination] = useState(null)
  const [isModalOpen, setIsModalOpen] = useState(false)

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({
      ...prev,
      [key]: value
    }))
  }

  const destinationTypes = [
    'All',
    'Hill Station',
    'Beach Destination',
    'Heritage City',
    'Spiritual Center',
    'Adventure Hub',
    'Cultural Center'
  ]

  if (loading) {
    return (
      <div className="min-h-screen bg-vintage-cream flex items-center justify-center">
        <div className="text-vintage-brown text-xl">Loading destinations...</div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen bg-vintage-cream flex items-center justify-center">
        <div className="text-red-600 text-xl">Error loading destinations: {error}</div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-vintage-cream">
      {/* Hero Section */}
      <div className="bg-vintage-brown text-vintage-cream py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="font-display text-4xl md:text-6xl mb-4">
              Heritage Destinations
            </h1>
            <p className="text-xl md:text-2xl text-vintage-cream/80 max-w-3xl mx-auto">
              Discover India's rich cultural heritage through carefully curated destinations
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Search and Filters */}
        <div className="mb-8">
          <div className="bg-white rounded-lg shadow-lg p-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              {/* Search */}
              <div className="relative">
                <EnhancedInput
                  type="text"
                  placeholder="Search destinations..."
                  value={filters.search}
                  onChange={(e) => handleFilterChange('search', e.target.value)}
                  icon={Search}
                />
              </div>

              {/* Region Filter */}
              <div>
                <CustomSelect
                  value={filters.region}
                  onChange={(value) => handleFilterChange('region', value)}
                  icon={MapPin}
                  options={[
                    { value: 'All', label: 'All Regions', icon: MapPin },
                    ...regions.map(region => ({
                      value: region.name,
                      label: region.name,
                      icon: MapPin
                    }))
                  ]}
                  placeholder="Select region"
                />
              </div>

              {/* Type Filter */}
              <div>
                <CustomSelect
                  value={filters.type}
                  onChange={(value) => handleFilterChange('type', value)}
                  icon={Filter}
                  options={destinationTypes.map(type => ({
                    value: type,
                    label: type,
                    icon: Filter
                  }))}
                  placeholder="Select type"
                />
              </div>

              {/* Rating Filter */}
              <div>
                <CustomSelect
                  value={filters.minRating}
                  onChange={(value) => handleFilterChange('minRating', parseFloat(value))}
                  icon={Star}
                  options={[
                    { value: 0, label: 'All Ratings', icon: Star },
                    { value: 4.0, label: '4.0+ Stars', description: 'Highly rated', icon: Star },
                    { value: 4.5, label: '4.5+ Stars', description: 'Excellent rating', icon: Star }
                  ]}
                  placeholder="Select rating"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Results Count and Quick Filters */}
        <div className="mb-6 flex items-center justify-between flex-wrap gap-3">
          <p className="text-vintage-brown/70">
            Found <span className="font-semibold">{destinations.length}</span> destinations
          </p>
          {currentUser && (
            <div className="flex items-center gap-2">
              <span className="text-sm text-vintage-brown/70">Quick filter:</span>
              <button
                onClick={() => handleFilterChange('visitedOnly', true)}
                className="px-3 py-1 text-sm rounded-full border-2 border-vintage-beige hover:border-vintage-brown"
              >
                Visited
              </button>
              <button
                onClick={() => handleFilterChange('visitedOnly', false)}
                className="px-3 py-1 text-sm rounded-full border-2 border-vintage-beige hover:border-vintage-brown"
              >
                All
              </button>
            </div>
          )}
        </div>

        {/* Destinations Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {(filters.visitedOnly && currentUser
            ? destinations.filter(d => visitedPlaceIds.includes(d.id))
            : destinations
          ).map((destination) => (
            <DestinationCard 
              key={destination.id} 
              destination={destination}
              onViewDetails={() => {
                setSelectedDestination(destination)
                setIsModalOpen(true)
              }}
              onPlanTrip={(dest) => {
                addToTripPlanner(dest)
              }}
            />
          ))}
        </div>

        {/* No Results */}
        {destinations.length === 0 && (
          <div className="text-center py-12">
            <MapPin className="h-16 w-16 text-vintage-brown/30 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-vintage-brown/70 mb-2">
              No destinations found
            </h3>
            <p className="text-vintage-brown/60">
              Try adjusting your filters to find more destinations
            </p>
          </div>
        )}
      </div>

      {/* Destination Details Modal */}
      <DestinationDetailsModal
        destination={selectedDestination}
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false)
          setSelectedDestination(null)
        }}
        onPlanTrip={(destination) => {
          addToTripPlanner(destination)
        }}
      />
    </div>
  )
}

// Destination Card Component
const DestinationCard = ({ destination, onViewDetails, onPlanTrip }) => {
  const [liked, setLiked] = useState(false)
  const { currentUser, visitedPlaceIds, toggleVisited } = useAuth()
  const isVisited = currentUser && visitedPlaceIds.includes(destination.id)

  return (
    <div className="card group hover:shadow-xl transition-all duration-300">
      {/* Image */}
      <div className="relative overflow-hidden rounded-t-lg h-48">
        <img
          src={`https://picsum.photos/400/300?random=${destination.id}`}
          alt={destination.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute top-4 right-4">
          <button
            onClick={() => setLiked(!liked)}
            className="p-2 bg-white/90 rounded-full hover:bg-white transition-colors"
          >
            <Heart 
              className={`h-5 w-5 ${liked ? 'text-red-500 fill-current' : 'text-vintage-brown'}`} 
            />
          </button>
        </div>
        <div className="absolute bottom-4 left-4 flex gap-2 items-center">
          <span className="bg-vintage-brown/90 text-vintage-cream px-3 py-1 rounded-full text-sm">
            {destination.type}
          </span>
          {isVisited && (
            <span className="bg-green-600/90 text-white px-3 py-1 rounded-full text-sm">
              Visited
            </span>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        {/* Header */}
        <div className="mb-3">
          <button
            type="button"
            onClick={() => onViewDetails && onViewDetails()}
            className="font-display text-left text-xl text-vintage-brown mb-1 hover:underline"
          >
            {destination.name}
          </button>
          <div className="flex items-center justify-between">
            <p className="text-vintage-brown/70 flex items-center">
              <MapPin className="h-4 w-4 mr-1" />
              {destination.state}
            </p>
            <div className="flex items-center">
              <Star className="h-4 w-4 text-yellow-500 fill-current mr-1" />
              <span className="font-semibold">{destination.rating}</span>
            </div>
          </div>
        </div>

        {/* Description */}
        <p className="text-vintage-brown/70 text-sm mb-4 line-clamp-3">
          {destination.description}
        </p>

        {/* Details */}
        <div className="space-y-2 mb-4">
          <div className="flex items-center text-sm text-vintage-brown/70">
            <Clock className="h-4 w-4 mr-2" />
            <span>{destination.idealDuration}</span>
          </div>
          <div className="flex items-center text-sm text-vintage-brown/70">
            <Calendar className="h-4 w-4 mr-2" />
            <span>{destination.bestTimeToVisit}</span>
          </div>
        </div>

        {/* Highlights */}
        <div className="mb-4">
          <div className="flex flex-wrap gap-1">
            {destination.highlights.slice(0, 3).map((highlight, index) => (
              <span
                key={index}
                className="bg-vintage-beige text-vintage-brown px-2 py-1 rounded text-xs"
              >
                {highlight}
              </span>
            ))}
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-2 flex-wrap">
          <button 
            onClick={() => onViewDetails && onViewDetails()}
            className="btn-primary flex-1 text-sm py-2"
          >
            View Details
          </button>
          <button 
            onClick={() => onPlanTrip && onPlanTrip(destination)}
            className="btn-secondary px-4 py-2 text-sm"
          >
            Plan Trip
          </button>
          {currentUser && (
            <button
              onClick={async () => {
                try {
                  await toggleVisited(destination.id)
                } catch (e) {
                  console.error('Toggle visited failed:', e)
                }
              }}
              className={`px-4 py-2 text-sm rounded-lg border-2 ${isVisited ? 'border-green-600 text-green-700 bg-green-50' : 'border-vintage-beige text-vintage-brown hover:border-vintage-brown'}`}
            >
              {isVisited ? 'Mark Unvisited' : 'Mark Visited'}
            </button>
          )}
        </div>
      </div>
    </div>
  )
}

export default Destinations