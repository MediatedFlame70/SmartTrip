import React from 'react'
import { X, MapPin, Calendar, Clock, Star, Heart, Camera, UtensilsCrossed } from 'lucide-react'

const DestinationDetailsModal = ({ destination, isOpen, onClose, onPlanTrip }) => {
  if (!isOpen || !destination) return null

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black bg-opacity-50 transition-opacity"
        onClick={onClose}
      />
      
      {/* Modal */}
      <div className="flex min-h-full items-center justify-center p-4">
        <div className="relative bg-white rounded-lg shadow-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-10 p-2 bg-white rounded-full shadow-lg hover:bg-vintage-beige transition-colors"
          >
            <X className="h-5 w-5 text-vintage-brown" />
          </button>

          {/* Image */}
          <div className="relative h-64 md:h-80 overflow-hidden rounded-t-lg">
            <img
              src={`https://picsum.photos/800/400?random=${destination.id}`}
              alt={destination.name}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6">
              <h2 className="font-display text-3xl md:text-4xl text-white mb-2">
                {destination.name}
              </h2>
              <div className="flex items-center gap-4 text-white/90">
                <div className="flex items-center">
                  <MapPin className="h-4 w-4 mr-1" />
                  <span>{destination.state}</span>
                </div>
                <div className="flex items-center">
                  <Star className="h-4 w-4 text-yellow-400 fill-current mr-1" />
                  <span className="font-semibold">{destination.rating}</span>
                </div>
                <span className="bg-vintage-brown/90 text-vintage-cream px-3 py-1 rounded-full text-sm">
                  {destination.type}
                </span>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="p-6 md:p-8">
            {/* Description */}
            <div className="mb-6">
              <h3 className="font-display text-xl text-vintage-brown mb-3">About</h3>
              <p className="text-vintage-brown/80 leading-relaxed">
                {destination.description}
              </p>
            </div>

            {/* Key Details */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div className="flex items-start gap-3">
                <Clock className="h-5 w-5 text-vintage-brown mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-medium text-vintage-brown mb-1">Ideal Duration</h4>
                  <p className="text-vintage-brown/70 text-sm">{destination.idealDuration}</p>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <Calendar className="h-5 w-5 text-vintage-brown mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-medium text-vintage-brown mb-1">Best Time to Visit</h4>
                  <p className="text-vintage-brown/70 text-sm">{destination.bestTimeToVisit}</p>
                </div>
              </div>
            </div>

            {/* Highlights */}
            {destination.highlights && destination.highlights.length > 0 && (
              <div className="mb-6">
                <h3 className="font-display text-xl text-vintage-brown mb-3">Highlights</h3>
                <div className="flex flex-wrap gap-2">
                  {destination.highlights.map((highlight, index) => (
                    <span
                      key={index}
                      className="bg-vintage-beige text-vintage-brown px-3 py-1 rounded-full text-sm"
                    >
                      {highlight}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Activities */}
            {destination.activities && destination.activities.length > 0 && (
              <div className="mb-6">
                <h3 className="font-display text-xl text-vintage-brown mb-3">Activities</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {destination.activities.map((activity, index) => (
                    <div key={index} className="flex items-center gap-2 text-vintage-brown/80">
                      <div className="w-2 h-2 bg-vintage-brown rounded-full flex-shrink-0" />
                      <span>{activity}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Cost Range */}
            {destination.cost && (
              <div className="mb-6 p-4 bg-vintage-beige rounded-lg">
                <h3 className="font-medium text-vintage-brown mb-2">Estimated Cost Range</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-sm">
                  {destination.cost.budget && (
                    <div>
                      <span className="text-vintage-brown/70">Budget:</span>
                      <span className="font-medium text-vintage-brown ml-2">
                        {destination.cost.budget}
                      </span>
                    </div>
                  )}
                  {destination.cost.midRange && (
                    <div>
                      <span className="text-vintage-brown/70">Mid-Range:</span>
                      <span className="font-medium text-vintage-brown ml-2">
                        {destination.cost.midRange}
                      </span>
                    </div>
                  )}
                  {destination.cost.luxury && (
                    <div>
                      <span className="text-vintage-brown/70">Luxury:</span>
                      <span className="font-medium text-vintage-brown ml-2">
                        {destination.cost.luxury}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Actions */}
            <div className="flex gap-3 pt-4 border-t border-vintage-beige">
              <button
                onClick={() => {
                  if (onPlanTrip) {
                    onPlanTrip(destination)
                  }
                  onClose()
                }}
                className="btn-primary flex-1 py-3 px-6"
              >
                Plan Trip
              </button>
              <button
                onClick={onClose}
                className="btn-secondary py-3 px-6"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default DestinationDetailsModal

