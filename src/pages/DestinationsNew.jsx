import React, { useState } from 'react'
import { Search, Filter, MapPin, Calendar, Star, Clock, Heart } from 'lucide-react'
import { useDestinations, useRegions } from '../hooks/useDestinations'

const Destinations = () => {
  const [filters, setFilters] = useState({
    region: 'All',
    type: 'All',
    search: '',
    minRating: 0
  })

  const { destinations, loading, error } = useDestinations(filters)
  const { regions } = useRegions()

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
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-vintage-brown/60 h-5 w-5" />
                <input
                  type="text"
                  placeholder="Search destinations..."
                  className="input-field pl-10"
                  value={filters.search}
                  onChange={(e) => handleFilterChange('search', e.target.value)}
                />
              </div>

              {/* Region Filter */}
              <div>
                <select
                  className="input-field"
                  value={filters.region}
                  onChange={(e) => handleFilterChange('region', e.target.value)}
                >
                  <option value="All">All Regions</option>
                  {regions.map(region => (
                    <option key={region.id} value={region.name}>
                      {region.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Type Filter */}
              <div>
                <select
                  className="input-field"
                  value={filters.type}
                  onChange={(e) => handleFilterChange('type', e.target.value)}
                >
                  {destinationTypes.map(type => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </div>

              {/* Rating Filter */}
              <div>
                <select
                  className="input-field"
                  value={filters.minRating}
                  onChange={(e) => handleFilterChange('minRating', parseFloat(e.target.value))}
                >
                  <option value={0}>All Ratings</option>
                  <option value={4.0}>4.0+ Stars</option>
                  <option value={4.5}>4.5+ Stars</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Results Count */}
        <div className="mb-6">
          <p className="text-vintage-brown/70">
            Found <span className="font-semibold">{destinations.length}</span> destinations
          </p>
        </div>

        {/* Destinations Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {destinations.map((destination) => (
            <DestinationCard key={destination.id} destination={destination} />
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
    </div>
  )
}

// Destination Card Component
const DestinationCard = ({ destination }) => {
  const [liked, setLiked] = useState(false)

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
        <div className="absolute bottom-4 left-4">
          <span className="bg-vintage-brown/90 text-vintage-cream px-3 py-1 rounded-full text-sm">
            {destination.type}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        {/* Header */}
        <div className="mb-3">
          <h3 className="font-display text-xl text-vintage-brown mb-1">
            {destination.name}
          </h3>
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
        <div className="flex gap-2">
          <button className="btn-primary flex-1 text-sm py-2">
            View Details
          </button>
          <button className="btn-secondary px-4 py-2 text-sm">
            Plan Trip
          </button>
        </div>
      </div>
    </div>
  )
}

export default Destinations