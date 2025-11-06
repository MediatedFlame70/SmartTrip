import React, { useState } from 'react'
import { Search, MapPin, Calendar, Users, Star, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { usePopularDestinations, useRegions } from '../hooks/useDestinations'

const HomePage = () => {
  const [searchQuery, setSearchQuery] = useState('')
  const { destinations: featuredDestinations } = usePopularDestinations(6)
  const { regions } = useRegions()

  const handleSearch = (e) => {
    e.preventDefault()
    // Navigate to destinations with search query
    console.log('Searching for:', searchQuery)
  }

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-b from-vintage-sepia to-vintage-cream py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="vintage-heading text-4xl md:text-6xl font-bold text-vintage-dark-brown mb-6">
              Discover India's
              <span className="text-vintage-brown block">Cultural Heritage</span>
            </h1>
            <p className="text-lg md:text-xl text-vintage-dark-brown mb-8 max-w-3xl mx-auto">
              Explore ancient temples, majestic forts, and hidden gems that tell the story of India's rich cultural tapestry.
            </p>
            
            {/* Search Bar */}
            {/* <form onSubmit={handleSearch} className="max-w-2xl mx-auto mb-12">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Where do you want to go?"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full px-6 py-4 pr-12 text-lg rounded-full border-2 border-vintage-beige bg-white focus:outline-none focus:border-vintage-brown shadow-lg"
                />
                <button
                  type="submit"
                  className="absolute right-2 top-2 p-2 bg-vintage-brown text-white rounded-full hover:bg-vintage-dark-brown transition-colors"
                >
                  <Search className="h-6 w-6" />
                </button>
              </div>
            </form> */}

            {/* Quick Actions */}
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                to="/planner"
                className="vintage-button px-6 py-3 rounded-full text-white font-medium hover:transform hover:scale-105 transition-all duration-200"
              >
                Plan Your Trip
              </Link>
              <Link
                to="/destinations"
                className="px-6 py-3 rounded-full border-2 border-vintage-brown text-vintage-brown font-medium hover:bg-vintage-brown hover:text-white transition-all duration-200"
              >
                Explore Destinations
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Destinations */}
      <section className="py-16 bg-vintage-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="vintage-heading text-3xl md:text-4xl font-bold text-vintage-dark-brown mb-4">
              Featured Heritage Destinations
            </h2>
            <p className="text-lg text-vintage-dark-brown max-w-2xl mx-auto">
              Discover these magnificent destinations that showcase India's incredible cultural legacy.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredDestinations.map((destination) => (
              <div key={destination.id} className="card group hover:shadow-xl transition-all duration-300">
                <div className="relative h-48 overflow-hidden rounded-t-lg">
                  <img
                    src={`https://picsum.photos/400/300?random=${destination.id}`}
                    alt={destination.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-4 right-4 bg-white/90 px-2 py-1 rounded-full flex items-center space-x-1">
                    <Star className="h-4 w-4 text-yellow-500 fill-current" />
                    <span className="text-sm font-medium">{destination.rating}</span>
                  </div>
                  <div className="absolute bottom-4 left-4">
                    <span className="bg-vintage-brown/90 text-vintage-cream px-3 py-1 rounded-full text-sm">
                      {destination.type}
                    </span>
                  </div>
                </div>
                
                <div className="p-6">
                  <h3 className="font-display text-xl text-vintage-brown mb-2">
                    {destination.name}
                  </h3>
                  <p className="text-vintage-brown/70 text-sm mb-3 line-clamp-2">
                    {destination.description}
                  </p>
                  
                  <div className="space-y-2 mb-4">
                    <div className="flex items-center text-sm text-vintage-brown/70">
                      <Calendar className="h-4 w-4 mr-2" />
                      <span>{destination.bestTimeToVisit}</span>
                    </div>
                    <div className="flex items-center text-sm text-vintage-brown/70">
                      <MapPin className="h-4 w-4 mr-2" />
                      <span>{destination.state}</span>
                    </div>
                  </div>

                  {/* Highlights */}
                  <div className="mb-4">
                    <div className="flex flex-wrap gap-1">
                      {destination.highlights.slice(0, 2).map((highlight, index) => (
                        <span
                          key={index}
                          className="bg-vintage-beige text-vintage-brown px-2 py-1 rounded text-xs"
                        >
                          {highlight}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  <Link
                    to={`/destinations`}
                    className="btn-primary w-full py-2 px-4 text-center inline-flex items-center justify-center"
                  >
                    Explore Destination
                    <ArrowRight className="h-4 w-4 ml-2" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Explore by Regions */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-display text-3xl md:text-4xl text-vintage-brown mb-4">
              Explore by Regions
            </h2>
            <p className="text-xl text-vintage-brown/70 max-w-2xl mx-auto">
              Discover the diverse cultural heritage across different regions of India
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {regions.slice(0, 6).map((region) => (
              <Link
                key={region.id}
                to={`/destinations?region=${encodeURIComponent(region.name)}`}
                className="group block"
              >
                <div className="card hover:shadow-xl transition-all duration-300">
                  <div className="relative h-32 overflow-hidden rounded-t-lg">
                    <img
                      src={`https://picsum.photos/400/200?random=${region.id}-region`}
                      alt={region.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-vintage-brown/20 group-hover:bg-vintage-brown/10 transition-colors duration-300"></div>
                  </div>
                  <div className="p-4">
                    <h3 className="font-display text-lg text-vintage-brown mb-2">
                      {region.name}
                    </h3>
                    <p className="text-vintage-brown/70 text-sm mb-3">
                      {region.description}
                    </p>
                    <div className="text-vintage-brown/60 text-xs">
                      {region.destinations.length} destinations
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-vintage-sepia">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="vintage-heading text-3xl md:text-4xl font-bold text-vintage-dark-brown mb-6">
            Start Your Heritage Journey Today
          </h2>
          <p className="text-lg text-vintage-dark-brown mb-8">
            Join thousands of travelers who have discovered India's hidden cultural treasures with our expert planning tools.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/planner"
              className="vintage-button px-8 py-3 rounded-full text-white font-medium hover:transform hover:scale-105 transition-all duration-200"
            >
              Create Your Itinerary
            </Link>
            <Link
              to="/hidden-gems"
              className="px-8 py-3 rounded-full border-2 border-vintage-brown text-vintage-brown font-medium hover:bg-vintage-brown hover:text-white transition-all duration-200"
            >
              Share Hidden Gems
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export default HomePage