import React, { useState } from 'react'
import { Calculator, Users, Car, Plane, Train, Home, UtensilsCrossed, MapPin, ShoppingBag, Camera, Bus } from 'lucide-react'
import { Pie } from 'react-chartjs-2'
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js'
import { useBudgetCalculator, useDestinations } from '../hooks/useDestinations'

ChartJS.register(ArcElement, Tooltip, Legend)

const BudgetPlanner = () => {
  const { destinations } = useDestinations({ limit: 50 })
  const {
    travelers,
    duration,
    accommodationType,
    transportMode,
    selectedDestinations,
    setTravelers,
    setDuration,
    setAccommodationType,
    setTransportMode,
    setSelectedDestinations,
    budgetBreakdown
  } = useBudgetCalculator()

  const handleDestinationToggle = (destination) => {
    setSelectedDestinations(prev => {
      const isSelected = prev.some(d => d.id === destination.id)
      if (isSelected) {
        return prev.filter(d => d.id !== destination.id)
      } else {
        return [...prev, destination]
      }
    })
  }

  // Chart data
  const chartData = {
    labels: ['Accommodation', 'Transport', 'Food', 'Local Transport', 'Activities', 'Shopping'],
    datasets: [
      {
        data: [
          budgetBreakdown.accommodation,
          budgetBreakdown.transport,
          budgetBreakdown.food,
          budgetBreakdown.localTransport,
          budgetBreakdown.activities,
          budgetBreakdown.shopping
        ],
        backgroundColor: [
          '#8b4513', // vintage-brown
          '#6b8e23', // vintage-olive
          '#daa520', // golden
          '#cd853f', // sandy brown
          '#a0522d', // sienna
          '#8fbc8f'  // dark sea green
        ],
        borderWidth: 2,
        borderColor: '#ffffff'
      }
    ]
  }

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom',
        labels: {
          padding: 20,
          font: {
            size: 12
          }
        }
      },
      tooltip: {
        callbacks: {
          label: function(context) {
            const value = context.parsed
            const total = context.dataset.data.reduce((a, b) => a + b, 0)
            const percentage = ((value / total) * 100).toFixed(1)
            return `${context.label}: ₹${value.toLocaleString()} (${percentage}%)`
          }
        }
      }
    }
  }

  return (
    <div className="min-h-screen bg-vintage-cream">
      {/* Hero Section */}
      <div className="bg-vintage-brown text-vintage-cream py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="font-display text-4xl md:text-6xl mb-4">
              Budget Calculator
            </h1>
            <p className="text-xl md:text-2xl text-vintage-cream/80 max-w-3xl mx-auto">
              Plan your heritage journey with accurate cost estimates
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Budget Configuration */}
          <div className="lg:col-span-2">
            <div className="card">
              <h2 className="font-display text-2xl text-vintage-brown mb-6">
                Trip Configuration
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Travelers */}
                <div>
                  <label className="block text-sm font-medium text-vintage-brown mb-2">
                    <Users className="inline h-4 w-4 mr-2" />
                    Number of Travelers
                  </label>
                  <input
                    type="number"
                    min="1"
                    max="20"
                    value={travelers}
                    onChange={(e) => setTravelers(parseInt(e.target.value) || 1)}
                    className="input-field"
                  />
                </div>

                {/* Duration */}
                <div>
                  <label className="block text-sm font-medium text-vintage-brown mb-2">
                    <Calendar className="inline h-4 w-4 mr-2" />
                    Duration (days)
                  </label>
                  <input
                    type="number"
                    min="1"
                    max="30"
                    value={duration}
                    onChange={(e) => setDuration(parseInt(e.target.value) || 1)}
                    className="input-field"
                  />
                </div>

                {/* Accommodation Type */}
                <div>
                  <label className="block text-sm font-medium text-vintage-brown mb-2">
                    <Home className="inline h-4 w-4 mr-2" />
                    Accommodation Type
                  </label>
                  <select
                    value={accommodationType}
                    onChange={(e) => setAccommodationType(e.target.value)}
                    className="input-field"
                  >
                    <option value="budget">Budget (₹1500/night)</option>
                    <option value="midRange">Mid-Range (₹3000/night)</option>
                    <option value="luxury">Luxury (₹6000/night)</option>
                  </select>
                </div>

                {/* Transport Mode */}
                <div>
                  <label className="block text-sm font-medium text-vintage-brown mb-2">
                    <Car className="inline h-4 w-4 mr-2" />
                    Primary Transport
                  </label>
                  <select
                    value={transportMode}
                    onChange={(e) => setTransportMode(e.target.value)}
                    className="input-field"
                  >
                    <option value="bus">Bus (₹500/person)</option>
                    <option value="train">Train (₹800/person)</option>
                    <option value="flight">Flight (₹2000/person)</option>
                  </select>
                </div>
              </div>

              {/* Destinations Selection */}
              <div className="mt-8">
                <h3 className="font-display text-lg text-vintage-brown mb-4">
                  Select Destinations (Optional)
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-64 overflow-y-auto">
                  {destinations.slice(0, 20).map((destination) => (
                    <label
                      key={destination.id}
                      className="flex items-center p-3 border border-vintage-beige rounded-lg hover:bg-vintage-beige/30 cursor-pointer"
                    >
                      <input
                        type="checkbox"
                        checked={selectedDestinations.some(d => d.id === destination.id)}
                        onChange={() => handleDestinationToggle(destination)}
                        className="mr-3 h-4 w-4 text-vintage-brown focus:ring-vintage-olive border-vintage-brown/30 rounded"
                      />
                      <div className="flex-1">
                        <div className="font-medium text-vintage-brown text-sm">
                          {destination.name}
                        </div>
                        <div className="text-vintage-brown/60 text-xs">
                          {destination.state}
                        </div>
                      </div>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Budget Summary */}
          <div className="space-y-6">
            {/* Cost Breakdown */}
            <div className="card">
              <h3 className="font-display text-lg text-vintage-brown mb-4">
                Cost Breakdown
              </h3>

              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="flex items-center text-sm text-vintage-brown">
                    <Home className="h-4 w-4 mr-2" />
                    Accommodation
                  </span>
                  <span className="font-medium">₹{budgetBreakdown.accommodation.toLocaleString()}</span>
                </div>

                <div className="flex justify-between items-center">
                  <span className="flex items-center text-sm text-vintage-brown">
                    <Plane className="h-4 w-4 mr-2" />
                    Transport
                  </span>
                  <span className="font-medium">₹{budgetBreakdown.transport.toLocaleString()}</span>
                </div>

                <div className="flex justify-between items-center">
                  <span className="flex items-center text-sm text-vintage-brown">
                    <UtensilsCrossed className="h-4 w-4 mr-2" />
                    Food
                  </span>
                  <span className="font-medium">₹{budgetBreakdown.food.toLocaleString()}</span>
                </div>

                <div className="flex justify-between items-center">
                  <span className="flex items-center text-sm text-vintage-brown">
                    <Car className="h-4 w-4 mr-2" />
                    Local Transport
                  </span>
                  <span className="font-medium">₹{budgetBreakdown.localTransport.toLocaleString()}</span>
                </div>

                <div className="flex justify-between items-center">
                  <span className="flex items-center text-sm text-vintage-brown">
                    <Camera className="h-4 w-4 mr-2" />
                    Activities
                  </span>
                  <span className="font-medium">₹{budgetBreakdown.activities.toLocaleString()}</span>
                </div>

                <div className="flex justify-between items-center">
                  <span className="flex items-center text-sm text-vintage-brown">
                    <ShoppingBag className="h-4 w-4 mr-2" />
                    Shopping
                  </span>
                  <span className="font-medium">₹{budgetBreakdown.shopping.toLocaleString()}</span>
                </div>

                <div className="border-t border-vintage-beige pt-3 mt-3">
                  <div className="flex justify-between items-center">
                    <span className="font-medium text-vintage-brown">Total Cost</span>
                    <span className="font-display text-xl text-vintage-brown">
                      ₹{budgetBreakdown.total.toLocaleString()}
                    </span>
                  </div>
                  <div className="flex justify-between items-center mt-1">
                    <span className="text-sm text-vintage-brown/70">Per Person</span>
                    <span className="font-medium text-vintage-brown">
                      ₹{budgetBreakdown.perPerson.toLocaleString()}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Visual Chart */}
            <div className="card">
              <h3 className="font-display text-lg text-vintage-brown mb-4">
                Expense Distribution
              </h3>
              <div className="h-64">
                <Pie data={chartData} options={chartOptions} />
              </div>
            </div>

            {/* Budget Tips */}
            <div className="card">
              <h3 className="font-display text-lg text-vintage-brown mb-4">
                Budget Tips
              </h3>
              <div className="space-y-3 text-sm text-vintage-brown/70">
                <div className="flex items-start">
                  <div className="w-2 h-2 bg-vintage-brown rounded-full mt-2 mr-3 flex-shrink-0"></div>
                  <p>Book accommodations in advance for better rates</p>
                </div>
                <div className="flex items-start">
                  <div className="w-2 h-2 bg-vintage-brown rounded-full mt-2 mr-3 flex-shrink-0"></div>
                  <p>Consider off-season travel for lower costs</p>
                </div>
                <div className="flex items-start">
                  <div className="w-2 h-2 bg-vintage-brown rounded-full mt-2 mr-3 flex-shrink-0"></div>
                  <p>Try local street food for authentic and affordable meals</p>
                </div>
                <div className="flex items-start">
                  <div className="w-2 h-2 bg-vintage-brown rounded-full mt-2 mr-3 flex-shrink-0"></div>
                  <p>Use public transport for local sightseeing</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default BudgetPlanner