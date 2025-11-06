import React, { useState } from 'react'
import { Calculator, Users, Car, Plane, Train, Home, UtensilsCrossed, MapPin, ShoppingBag, Camera, Bus, Calendar, DollarSign, PieChart } from 'lucide-react'
import { Pie } from 'react-chartjs-2'
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js'
import { useBudgetCalculator } from '../hooks/useDestinations'
import CustomSelect from '../components/ui/CustomSelect'
import EnhancedInput from '../components/ui/EnhancedInput'

ChartJS.register(ArcElement, Tooltip, Legend)

const BudgetPlanner = () => {
  const {
    travelers,
    duration,
    accommodationType,
    transportMode,
    selectedDestinations,
    totalBudget,
    budgetAllocation,
    allocationMode,
    customCosts,
    setTravelers,
    setDuration,
    setAccommodationType,
    setTransportMode,
    setTotalBudget,
    setAllocationMode,
    updateBudgetAllocation,
    updateCustomCost,
    budgetBreakdown
  } = useBudgetCalculator()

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

              {/* Total Budget Input */}
              <div className="mb-6 p-4 bg-vintage-beige/30 rounded-xl">
                <EnhancedInput
                  type="number"
                  min="0"
                  step="100"
                  value={totalBudget || ''}
                  onChange={(e) => setTotalBudget(e.target.value ? parseFloat(e.target.value) : null)}
                  placeholder="Enter your total budget (e.g., 50000)"
                  icon={DollarSign}
                  label="Your Total Budget (₹)"
                  description="Enter your total budget for the trip. The calculator will show you how to allocate it."
                  size="lg"
                />
              </div>

              {/* Allocation Mode Toggle */}
              {totalBudget && totalBudget > 0 && (
                <div className="mb-6 p-6 bg-gradient-to-r from-vintage-beige/20 to-vintage-olive/10 rounded-xl border-2 border-vintage-beige">
                  <label className="block text-sm font-semibold text-vintage-brown mb-4">
                    Budget Allocation Mode
                  </label>
                  <div className="flex gap-6">
                    <label className="flex items-center cursor-pointer group">
                      <input
                        type="radio"
                        name="allocationMode"
                        value="auto"
                        checked={allocationMode === 'auto'}
                        onChange={(e) => setAllocationMode(e.target.value)}
                        className="mr-3 h-5 w-5 text-vintage-brown focus:ring-vintage-olive border-vintage-brown/40 rounded-full"
                      />
                      <span className="text-vintage-brown font-medium group-hover:text-vintage-olive transition-colors">
                        Auto (Based on trip settings)
                      </span>
                    </label>
                    <label className="flex items-center cursor-pointer group">
                      <input
                        type="radio"
                        name="allocationMode"
                        value="manual"
                        checked={allocationMode === 'manual'}
                        onChange={(e) => setAllocationMode(e.target.value)}
                        className="mr-3 h-5 w-5 text-vintage-brown focus:ring-vintage-olive border-vintage-brown/40 rounded-full"
                      />
                      <span className="text-vintage-brown font-medium group-hover:text-vintage-olive transition-colors">
                        Manual (Set percentages)
                      </span>
                    </label>
                  </div>
                </div>
              )}

              {/* Manual Allocation Inputs */}
              {totalBudget && totalBudget > 0 && allocationMode === 'manual' && (
                <div className="mb-6 p-6 bg-gradient-to-br from-vintage-beige/40 to-vintage-olive/10 rounded-xl border-2 border-vintage-beige">
                  <h3 className="font-semibold text-vintage-brown mb-4 flex items-center">
                    <DollarSign className="h-5 w-5 mr-2 text-vintage-olive" />
                    Allocate Your Budget (%)
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {Object.entries(budgetAllocation).map(([key, value]) => (
                      <div key={key}>
                        <label className="block text-sm font-medium text-vintage-brown mb-1 capitalize">
                          {key.replace(/([A-Z])/g, ' $1').trim()} (%)
                        </label>
                        <input
                          type="number"
                          min="0"
                          max="100"
                          step="1"
                          value={value}
                          onChange={(e) => updateBudgetAllocation(key, e.target.value)}
                          className="input-field"
                        />
                      </div>
                    ))}
                  </div>
                  <div className="mt-3 text-sm text-vintage-brown/70">
                    Total: {Object.values(budgetAllocation).reduce((sum, val) => sum + val, 0).toFixed(1)}%
                  </div>
                </div>
              )}

              <div className="form-grid grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Travelers */}
                <div className="form-element">
                  <EnhancedInput
                    type="number"
                    min="1"
                    max="20"
                    value={travelers}
                    onChange={(e) => setTravelers(parseInt(e.target.value) || 1)}
                    icon={Users}
                    label="Number of Travelers"
                  />
                </div>

                {/* Duration */}
                <div className="form-element">
                  <EnhancedInput
                    type="number"
                    min="1"
                    max="30"
                    value={duration}
                    onChange={(e) => setDuration(parseInt(e.target.value) || 1)}
                    icon={Calendar}
                    label="Duration (days)"
                  />
                </div>

                {/* Accommodation Type */}
                <div className="form-element">
                  <label className="block text-sm font-medium text-vintage-brown mb-2">
                    <Home className="inline h-4 w-4 mr-2" />
                    Accommodation Type
                  </label>
                  <CustomSelect
                    value={accommodationType}
                    onChange={setAccommodationType}
                    icon={Home}
                    options={[
                      { 
                        value: 'budget', 
                        label: 'Budget', 
                        description: '₹1500/night - Basic amenities',
                        icon: Home
                      },
                      { 
                        value: 'midRange', 
                        label: 'Mid-Range', 
                        description: '₹3000/night - Comfortable stay',
                        icon: Home
                      },
                      { 
                        value: 'luxury', 
                        label: 'Luxury', 
                        description: '₹6000/night - Premium experience',
                        icon: Home
                      }
                    ]}
                    placeholder="Select accommodation type"
                  />
                </div>

                {/* Transport Mode */}
                <div className="form-element">
                  <label className="block text-sm font-medium text-vintage-brown mb-2">
                    <Car className="inline h-4 w-4 mr-2" />
                    Primary Transport
                  </label>
                  <CustomSelect
                    value={transportMode}
                    onChange={setTransportMode}
                    icon={Car}
                    options={[
                      { 
                        value: 'bus', 
                        label: 'Bus', 
                        description: '₹500/person - Budget friendly',
                        icon: Bus
                      },
                      { 
                        value: 'train', 
                        label: 'Train', 
                        description: '₹800/person - Scenic routes',
                        icon: Train
                      },
                      { 
                        value: 'flight', 
                        label: 'Flight', 
                        description: '₹2000/person - Quick travel',
                        icon: Plane
                      }
                    ]}
                    placeholder="Select transport mode"
                  />
                </div>
              </div>


              {/* Custom Cost Inputs - Allow user to override location-based costs */}
              <div className="mt-8 p-6 bg-gradient-to-br from-vintage-beige/30 to-vintage-olive/10 rounded-xl border-2 border-vintage-beige">
                <h3 className="font-semibold text-vintage-brown mb-3 flex items-center">
                  <DollarSign className="h-5 w-5 mr-2 text-vintage-olive" />
                  Customize Costs (Optional - Override location-based estimates)
                </h3>
                <p className="text-sm text-vintage-brown/70 mb-4">
                  {selectedDestinations.length > 0 
                    ? `Costs are calculated based on selected destinations. You can override them below.`
                    : `Enter custom costs per person. If no destinations selected, default values will be used.`}
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <EnhancedInput
                      type="number"
                      min="0"
                      step="100"
                      value={customCosts.accommodation || ''}
                      onChange={(e) => updateCustomCost('accommodation', e.target.value)}
                      placeholder={selectedDestinations.length > 0 ? 'Auto-calculated' : 'e.g., 3000'}
                      icon={Home}
                      label="Accommodation (₹/person/night)"
                    />
                  </div>
                  <div>
                    <EnhancedInput
                      type="number"
                      min="0"
                      step="100"
                      value={customCosts.food || ''}
                      onChange={(e) => updateCustomCost('food', e.target.value)}
                      placeholder={selectedDestinations.length > 0 ? 'Auto-calculated' : 'e.g., 1500'}
                      icon={UtensilsCrossed}
                      label="Food (₹/person/day)"
                    />
                  </div>
                  <div>
                    <EnhancedInput
                      type="number"
                      min="0"
                      step="100"
                      value={customCosts.activities || ''}
                      onChange={(e) => updateCustomCost('activities', e.target.value)}
                      placeholder={selectedDestinations.length > 0 ? 'Auto-calculated' : 'e.g., 1000'}
                      icon={MapPin}
                      label="Activities (₹/person/day)"
                    />
                  </div>
                  <div>
                    <EnhancedInput
                      type="number"
                      min="0"
                      step="100"
                      value={customCosts.shopping || ''}
                      onChange={(e) => updateCustomCost('shopping', e.target.value)}
                      placeholder={selectedDestinations.length > 0 ? 'Auto-calculated' : 'e.g., 2000'}
                      icon={ShoppingBag}
                      label="Shopping (₹/person/trip)"
                    />
                  </div>
                  <div>
                    <EnhancedInput
                      type="number"
                      min="0"
                      step="50"
                      value={customCosts.localTransport || ''}
                      onChange={(e) => updateCustomCost('localTransport', e.target.value)}
                      placeholder={selectedDestinations.length > 0 ? 'Auto-calculated' : 'e.g., 300'}
                      icon={Car}
                      label="Local Transport (₹/person/day)"
                    />
                  </div>
                </div>
              </div>

              {/* Destinations from Trip Planner */}
              <div className="mt-8">
                <h3 className="font-display text-xl text-vintage-brown mb-6 flex items-center">
                  <MapPin className="h-6 w-6 mr-3 text-vintage-olive" />
                  Destinations in Your Trip
                </h3>
                
                {selectedDestinations.length > 0 ? (
                  <div className="space-y-3 mb-4">
                    {selectedDestinations.map((destination) => (
                      <div
                        key={destination.id}
                        className="flex items-center justify-between p-4 border-2 border-vintage-olive/30 rounded-xl bg-gradient-to-r from-vintage-olive/5 to-vintage-beige/20 hover:shadow-lg transition-all duration-200"
                      >
                        <div className="flex items-center">
                          <div className="p-2 bg-vintage-olive/10 rounded-lg mr-4">
                            <MapPin className="h-5 w-5 text-vintage-olive" />
                          </div>
                          <div>
                            <div className="font-semibold text-vintage-brown">
                              {destination.name}
                            </div>
                            <div className="text-vintage-brown/60 text-sm">
                              {destination.state} • {destination.cost[accommodationType] || destination.cost.midRange}
                            </div>
                          </div>
                        </div>
                        <div className="text-sm text-vintage-olive font-semibold bg-vintage-olive/10 px-3 py-1 rounded-full">
                          From Trip Planner
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="p-6 bg-vintage-beige/20 rounded-xl border-2 border-dashed border-vintage-beige text-center">
                    <MapPin className="h-12 w-12 mx-auto text-vintage-brown/40 mb-3" />
                    <p className="text-vintage-brown/60 mb-4 font-medium">
                      No destinations selected yet
                    </p>
                    <a 
                      href="/trip-planner" 
                      className="inline-flex items-center text-sm text-vintage-olive hover:text-vintage-brown transition-colors font-medium"
                    >
                      Add destinations in Trip Planner →
                    </a>
                  </div>
                )}
                
                <p className="text-xs text-vintage-brown/60 mt-2">
                  Budget calculations are automatically updated based on destinations selected in the Trip Planner.
                  <br />
                  <a href="/trip-planner" className="text-vintage-olive hover:underline">
                    Go to Trip Planner to add/remove destinations
                  </a>
                </p>
              </div>
            </div>
          </div>

          {/* Budget Summary */}
          <div className="space-y-6">
            {/* Cost Breakdown */}
            <div className="card p-6 bg-gradient-to-br from-white to-vintage-beige/20">
              <h3 className="font-display text-xl text-vintage-brown mb-6 flex items-center">
                <Calculator className="h-6 w-6 mr-3 text-vintage-olive" />
                Cost Breakdown
              </h3>

              <div className="space-y-4">
                <div className="flex justify-between items-center p-3 bg-white/60 rounded-lg border border-vintage-beige">
                  <span className="flex items-center text-vintage-brown font-medium">
                    <Home className="h-5 w-5 mr-3 text-vintage-olive" />
                    Accommodation
                  </span>
                  <span className="font-bold text-vintage-brown">₹{budgetBreakdown.accommodation.toLocaleString()}</span>
                </div>

                <div className="flex justify-between items-center p-3 bg-white/60 rounded-lg border border-vintage-beige">
                  <span className="flex items-center text-vintage-brown font-medium">
                    <Plane className="h-5 w-5 mr-3 text-vintage-olive" />
                    Transport
                  </span>
                  <span className="font-bold text-vintage-brown">₹{budgetBreakdown.transport.toLocaleString()}</span>
                </div>

                <div className="flex justify-between items-center p-3 bg-white/60 rounded-lg border border-vintage-beige">
                  <span className="flex items-center text-vintage-brown font-medium">
                    <UtensilsCrossed className="h-5 w-5 mr-3 text-vintage-olive" />
                    Food
                  </span>
                  <span className="font-bold text-vintage-brown">₹{budgetBreakdown.food.toLocaleString()}</span>
                </div>

                <div className="flex justify-between items-center p-3 bg-white/60 rounded-lg border border-vintage-beige">
                  <span className="flex items-center text-vintage-brown font-medium">
                    <Car className="h-5 w-5 mr-3 text-vintage-olive" />
                    Local Transport
                  </span>
                  <span className="font-bold text-vintage-brown">₹{budgetBreakdown.localTransport.toLocaleString()}</span>
                </div>

                <div className="flex justify-between items-center p-3 bg-white/60 rounded-lg border border-vintage-beige">
                  <span className="flex items-center text-vintage-brown font-medium">
                    <Camera className="h-5 w-5 mr-3 text-vintage-olive" />
                    Activities
                  </span>
                  <span className="font-bold text-vintage-brown">₹{budgetBreakdown.activities.toLocaleString()}</span>
                </div>

                <div className="flex justify-between items-center p-3 bg-white/60 rounded-lg border border-vintage-beige">
                  <span className="flex items-center text-vintage-brown font-medium">
                    <ShoppingBag className="h-5 w-5 mr-3 text-vintage-olive" />
                    Shopping
                  </span>
                  <span className="font-bold text-vintage-brown">₹{budgetBreakdown.shopping.toLocaleString()}</span>
                </div>

                <div className="border-t-2 border-vintage-olive/30 pt-4 mt-4 bg-gradient-to-r from-vintage-beige/30 to-vintage-olive/10 p-4 rounded-lg">
                  {totalBudget && totalBudget > 0 ? (
                    <>
                      <div className="flex justify-between items-center mb-3">
                        <span className="font-semibold text-vintage-brown">Your Budget</span>
                        <span className="font-display text-2xl text-vintage-olive">
                          ₹{totalBudget.toLocaleString()}
                        </span>
                      </div>
                      <div className="flex justify-between items-center mb-2">
                        <span className="font-semibold text-vintage-brown">
                          {allocationMode === 'auto' ? 'Estimated Cost' : 'Allocated'}
                        </span>
                        <span className={`font-display text-xl ${budgetBreakdown.isOverBudget ? 'text-red-600' : 'text-vintage-brown'}`}>
                          ₹{budgetBreakdown.total.toLocaleString()}
                        </span>
                      </div>
                      {allocationMode === 'auto' && (
                        <div className={`flex justify-between items-center mb-2 p-2 rounded ${budgetBreakdown.isOverBudget ? 'bg-red-50 text-red-700' : budgetBreakdown.remaining > 0 ? 'bg-green-50 text-green-700' : 'bg-vintage-beige'}`}>
                          <span className="font-medium">
                            {budgetBreakdown.isOverBudget ? 'Over Budget by' : 'Remaining'}
                          </span>
                          <span className="font-semibold">
                            ₹{Math.abs(budgetBreakdown.remaining || 0).toLocaleString()}
                          </span>
                        </div>
                      )}
                      <div className="flex justify-between items-center mt-2 pt-2 border-t border-vintage-beige">
                        <span className="text-sm text-vintage-brown/70">Per Person</span>
                        <span className="font-medium text-vintage-brown">
                          ₹{budgetBreakdown.perPerson.toLocaleString()}
                        </span>
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="flex justify-between items-center">
                        <span className="font-medium text-vintage-brown">Estimated Cost</span>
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
                    </>
                  )}
                </div>
              </div>
            </div>

            {/* Visual Chart */}
            <div className="card p-6 bg-gradient-to-br from-white to-vintage-beige/20">
              <h3 className="font-display text-xl text-vintage-brown mb-6 flex items-center">
                <PieChart className="h-6 w-6 mr-3 text-vintage-olive" />
                Expense Distribution
              </h3>
              <div className="h-64">
                <Pie data={chartData} options={chartOptions} />
              </div>
            </div>

            {/* Budget Tips */}
            <div className="card p-6 bg-gradient-to-br from-vintage-olive/5 to-vintage-beige/20 border-2 border-vintage-olive/20">
              <h3 className="font-display text-xl text-vintage-brown mb-6 flex items-center">
                <DollarSign className="h-6 w-6 mr-3 text-vintage-olive" />
                Budget Tips
              </h3>
              <div className="space-y-4">
                <div className="flex items-start p-3 bg-white/60 rounded-lg">
                  <div className="p-2 bg-vintage-olive/10 rounded-full mr-4 flex-shrink-0">
                    <Home className="h-4 w-4 text-vintage-olive" />
                  </div>
                  <p className="text-vintage-brown font-medium">Book accommodations in advance for better rates</p>
                </div>
                <div className="flex items-start p-3 bg-white/60 rounded-lg">
                  <div className="p-2 bg-vintage-olive/10 rounded-full mr-4 flex-shrink-0">
                    <Calendar className="h-4 w-4 text-vintage-olive" />
                  </div>
                  <p className="text-vintage-brown font-medium">Consider off-season travel for lower costs</p>
                </div>
                <div className="flex items-start p-3 bg-white/60 rounded-lg">
                  <div className="p-2 bg-vintage-olive/10 rounded-full mr-4 flex-shrink-0">
                    <UtensilsCrossed className="h-4 w-4 text-vintage-olive" />
                  </div>
                  <p className="text-vintage-brown font-medium">Try local street food for authentic and affordable meals</p>
                </div>
                <div className="flex items-start p-3 bg-white/60 rounded-lg">
                  <div className="p-2 bg-vintage-olive/10 rounded-full mr-4 flex-shrink-0">
                    <Bus className="h-4 w-4 text-vintage-olive" />
                  </div>
                  <p className="text-vintage-brown font-medium">Use public transport for local sightseeing</p>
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