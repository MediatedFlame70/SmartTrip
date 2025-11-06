// Custom hook for managing destinations data
import { useState, useEffect, useMemo, useCallback } from 'react'
import { heritageDestinations, placesByCity, regions } from '../data/destinationsData'

// Shared trip state - this connects trip planner with budget calculator
let sharedTripState = {
  selectedDestinations: [],
  tripDuration: 7,
  budget: 'midRange',
  listeners: new Set()
}

const notifyListeners = () => {
  sharedTripState.listeners.forEach(listener => listener({ ...sharedTripState }))
}

const updateSharedState = (updates) => {
  sharedTripState = { ...sharedTripState, ...updates }
  notifyListeners()
}

export const useDestinations = (filters = {}) => {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  // Filter destinations based on criteria
  const filteredDestinations = useMemo(() => {
    let destinations = [...heritageDestinations]

    // Apply region filter
    if (filters.region && filters.region !== 'All') {
      destinations = destinations.filter(dest => dest.region === filters.region)
    }

    // Apply type filter
    if (filters.type && filters.type !== 'All') {
      destinations = destinations.filter(dest => dest.type === filters.type)
    }

    // Apply rating filter
    if (filters.minRating) {
      destinations = destinations.filter(dest => dest.rating >= filters.minRating)
    }

    // Apply search filter
    if (filters.search) {
      const searchTerm = filters.search.toLowerCase()
      destinations = destinations.filter(dest => 
        dest.name.toLowerCase().includes(searchTerm) ||
        dest.description.toLowerCase().includes(searchTerm) ||
        dest.highlights.some(highlight => 
          highlight.toLowerCase().includes(searchTerm)
        ) ||
        dest.activities.some(activity => 
          activity.toLowerCase().includes(searchTerm)
        )
      )
    }

    // Sort by rating (highest first)
    destinations.sort((a, b) => b.rating - a.rating)

    // Apply limit
    if (filters.limit) {
      destinations = destinations.slice(0, filters.limit)
    }

    return destinations
  }, [filters])

  return {
    destinations: filteredDestinations,
    loading,
    error,
    totalCount: heritageDestinations.length
  }
}

export const useDestinationById = (id) => {
  const destination = useMemo(() => {
    return heritageDestinations.find(dest => dest.id === id)
  }, [id])

  const places = useMemo(() => {
    if (destination) {
      return placesByCity[destination.name] || []
    }
    return []
  }, [destination])

  return {
    destination,
    places,
    loading: false,
    error: null
  }
}

export const useRegions = () => {
  return {
    regions,
    loading: false,
    error: null
  }
}

export const usePlaces = (cityName) => {
  const places = useMemo(() => {
    return placesByCity[cityName] || []
  }, [cityName])

  return {
    places,
    loading: false,
    error: null
  }
}

export const usePopularDestinations = (limit = 6) => {
  const popularDestinations = useMemo(() => {
    return heritageDestinations
      .sort((a, b) => b.rating - a.rating)
      .slice(0, limit)
  }, [limit])

  return {
    destinations: popularDestinations,
    loading: false,
    error: null
  }
}

export const useDestinationsByRegion = (regionName) => {
  const destinations = useMemo(() => {
    return heritageDestinations.filter(dest => dest.region === regionName)
  }, [regionName])

  return {
    destinations,
    loading: false,
    error: null
  }
}

export const useSearchDestinations = (searchTerm) => {
  const [results, setResults] = useState([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (!searchTerm || searchTerm.length < 2) {
      setResults([])
      return
    }

    setLoading(true)
    
    // Simulate API delay
    const timer = setTimeout(() => {
      const searchResults = heritageDestinations.filter(dest =>
        dest.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        dest.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        dest.highlights.some(highlight => 
          highlight.toLowerCase().includes(searchTerm.toLowerCase())
        ) ||
        dest.activities.some(activity => 
          activity.toLowerCase().includes(searchTerm.toLowerCase())
        )
      )
      
      setResults(searchResults)
      setLoading(false)
    }, 300)

    return () => clearTimeout(timer)
  }, [searchTerm])

  return {
    results,
    loading,
    error: null
  }
}

// Trip planning utilities
export const useTripPlanner = () => {
  const [state, setState] = useState(sharedTripState)

  useEffect(() => {
    const listener = (newState) => setState(newState)
    sharedTripState.listeners.add(listener)
    
    return () => {
      sharedTripState.listeners.delete(listener)
    }
  }, [])

  const addDestination = useCallback((destination) => {
    const currentDestinations = sharedTripState.selectedDestinations
    if (currentDestinations.find(d => d.id === destination.id)) {
      return // Don't add duplicates
    }
    updateSharedState({
      selectedDestinations: [...currentDestinations, destination]
    })
  }, [])

  const removeDestination = useCallback((destinationId) => {
    updateSharedState({
      selectedDestinations: sharedTripState.selectedDestinations.filter(d => d.id !== destinationId)
    })
  }, [])

  const setTripDuration = useCallback((duration) => {
    updateSharedState({ tripDuration: duration })
  }, [])

  const setBudget = useCallback((budget) => {
    updateSharedState({ budget })
  }, [])

  const calculateEstimatedCost = useMemo(() => {
    if (state.selectedDestinations.length === 0) return 0

    const avgCostPerDestination = state.selectedDestinations.reduce((total, dest) => {
      const costRange = dest.cost[state.budget] || dest.cost.midRange
      // Extract the first number after the currency symbol and commas
      const match = costRange.match(/₹\s*([\d,]+)/)
      const costValue = match ? parseInt(match[1].replace(/,/g, '')) : 0
      return total + costValue
    }, 0) / state.selectedDestinations.length

    return Math.round(avgCostPerDestination * state.tripDuration)
  }, [state.selectedDestinations, state.tripDuration, state.budget])

  const generateItinerary = useMemo(() => {
    if (state.selectedDestinations.length === 0) return []

    const daysPerDestination = Math.floor(state.tripDuration / state.selectedDestinations.length)
    const extraDays = state.tripDuration % state.selectedDestinations.length

    return state.selectedDestinations.map((dest, index) => {
      const days = daysPerDestination + (index < extraDays ? 1 : 0)
      const places = placesByCity[dest.name] || []
      
      return {
        destination: dest,
        days,
        places: places.slice(0, Math.min(days * 2, places.length)),
        estimatedCost: (() => {
          const range = dest.cost[state.budget] || dest.cost.midRange
          const match = range.match(/₹\s*([\d,]+)/)
          const base = match ? parseInt(match[1].replace(/,/g, '')) : 0
          return base * days
        })()
      }
    })
  }, [state.selectedDestinations, state.tripDuration, state.budget])

  return {
    selectedDestinations: state.selectedDestinations,
    tripDuration: state.tripDuration,
    budget: state.budget,
    addDestination,
    removeDestination,
    setTripDuration,
    setBudget,
    calculateEstimatedCost,
    generateItinerary,
    clearTrip: () => updateSharedState({ selectedDestinations: [] })
  }
}

// Budget calculation utilities - now connected to shared trip state
export const useBudgetCalculator = () => {
  const [travelers, setTravelers] = useState(2)
  const [accommodationType, setAccommodationType] = useState('midRange')
  const [transportMode, setTransportMode] = useState('flight')
  
  // Listen to shared trip state for destinations and duration
  const [tripState, setTripState] = useState(sharedTripState)

  useEffect(() => {
    const listener = (newState) => setTripState(newState)
    sharedTripState.listeners.add(listener)
    
    return () => {
      sharedTripState.listeners.delete(listener)
    }
  }, [])

  // Use trip duration from shared state, but allow override
  const duration = tripState.tripDuration
  const selectedDestinations = tripState.selectedDestinations
  
  // User's total budget
  const [totalBudget, setTotalBudget] = useState(null)
  
  // Custom costs per category (per person per day) - user can override
  const [customCosts, setCustomCosts] = useState({
    accommodation: null, // ₹/person/night
    food: null, // ₹/person/day
    activities: null, // ₹/person/day
    shopping: null, // ₹/person/trip
    localTransport: null // ₹/person/day
  })
  
  // Manual allocation of total budget (percentages that sum to 100)
  const [budgetAllocation, setBudgetAllocation] = useState({
    accommodation: 30,
    transport: 20,
    food: 25,
    localTransport: 5,
    activities: 15,
    shopping: 5
  })
  
  const [allocationMode, setAllocationMode] = useState('auto') // 'auto' or 'manual'
  
  // Helper function to extract cost from destination cost string
  const extractCostFromRange = (costString, budgetType) => {
    if (!costString) return null
    // Extract the first number from strings like "₹2000-3000/day" or "₹5000+/day"
    const match = costString.match(/₹(\d+)/)
    if (match) {
      const baseCost = parseInt(match[1])
      // Adjust based on budget type (use mid-point for ranges)
      if (budgetType === 'budget') return baseCost
      if (budgetType === 'midRange') return baseCost * 1.5 // Approximate mid-point
      if (budgetType === 'luxury') return baseCost * 2 // Approximate high-end
    }
    return null
  }
  
  // Calculate average daily cost from selected destinations
  const getAverageDailyCost = () => {
    if (selectedDestinations.length === 0) return null
    
    const costs = selectedDestinations
      .map(dest => {
        const costStr = dest.cost?.[accommodationType] || dest.cost?.midRange
        return extractCostFromRange(costStr, accommodationType)
      })
      .filter(cost => cost !== null)
    
    if (costs.length === 0) return null
    return costs.reduce((sum, cost) => sum + cost, 0) / costs.length
  }

  const budgetBreakdown = useMemo(() => {
    // Get average daily cost from selected destinations
    const avgDailyCost = getAverageDailyCost()
    
    // Calculate base costs based on destinations or use defaults
    let baseAccommodation, baseFood, baseActivities, baseShopping, baseLocalTransport
    
    if (avgDailyCost) {
      // Break down destination daily cost into categories
      // Typical breakdown: Accommodation 40%, Food 30%, Activities 15%, Shopping 10%, Local Transport 5%
      baseAccommodation = customCosts.accommodation || Math.round(avgDailyCost * 0.4)
      baseFood = customCosts.food || Math.round(avgDailyCost * 0.3)
      baseActivities = customCosts.activities || Math.round(avgDailyCost * 0.15)
      baseShopping = customCosts.shopping || Math.round(avgDailyCost * 0.1 * duration) // Shopping is per trip
      baseLocalTransport = customCosts.localTransport || Math.round(avgDailyCost * 0.05)
    } else {
      // Use defaults when no destinations selected
      baseAccommodation = customCosts.accommodation || (accommodationType === 'budget' ? 1500 : accommodationType === 'midRange' ? 3000 : 6000)
      baseFood = customCosts.food || (accommodationType === 'budget' ? 800 : accommodationType === 'midRange' ? 1500 : 3000)
      baseActivities = customCosts.activities || (accommodationType === 'budget' ? 500 : accommodationType === 'midRange' ? 1000 : 2000)
      baseShopping = customCosts.shopping || (accommodationType === 'budget' ? 500 : accommodationType === 'midRange' ? 1000 : 2500)
      baseLocalTransport = customCosts.localTransport || 300
    }

    const transport = {
      bus: 500,
      train: 800,
      flight: 2000
    }

    // Calculate costs
    const accommodationCost = baseAccommodation * duration * travelers
    const transportCost = transport[transportMode] * travelers * (selectedDestinations.length || 1)
    const foodCost = baseFood * duration * travelers
    const localTransportCost = baseLocalTransport * duration * travelers
    const activitiesCost = baseActivities * duration * travelers
    const shoppingCost = baseShopping * travelers // Shopping is per trip, not per day
    
    const calculatedTotal = accommodationCost + transportCost + foodCost + localTransportCost + activitiesCost + shoppingCost

    if (!totalBudget || totalBudget <= 0) {
      // No budget set - show estimated costs
      return {
        accommodation: accommodationCost,
        transport: transportCost,
        food: foodCost,
        localTransport: localTransportCost,
        activities: activitiesCost,
        shopping: shoppingCost,
        total: calculatedTotal,
        perPerson: Math.round(calculatedTotal / travelers),
        remaining: 0,
        isOverBudget: false
      }
    }

    // Budget is set - allocate based on mode
    if (allocationMode === 'manual') {
      // Manual allocation: use percentages
      const accommodationCost = Math.round(totalBudget * (budgetAllocation.accommodation / 100))
      const transportCost = Math.round(totalBudget * (budgetAllocation.transport / 100))
      const foodCost = Math.round(totalBudget * (budgetAllocation.food / 100))
      const localTransportCost = Math.round(totalBudget * (budgetAllocation.localTransport / 100))
      const activitiesCost = Math.round(totalBudget * (budgetAllocation.activities / 100))
      const shoppingCost = Math.round(totalBudget * (budgetAllocation.shopping / 100))
      
      const allocatedTotal = accommodationCost + transportCost + foodCost + localTransportCost + activitiesCost + shoppingCost
      const remaining = totalBudget - allocatedTotal

      return {
        accommodation: accommodationCost,
        transport: transportCost,
        food: foodCost,
        localTransport: localTransportCost,
        activities: activitiesCost,
        shopping: shoppingCost,
        total: allocatedTotal,
        perPerson: Math.round(allocatedTotal / travelers),
        remaining,
        isOverBudget: false,
        totalBudget
      }
    } else {
      // Auto allocation: calculate costs and see if they fit in budget
      const remaining = totalBudget - calculatedTotal
      const isOverBudget = calculatedTotal > totalBudget

      return {
        accommodation: accommodationCost,
        transport: transportCost,
        food: foodCost,
        localTransport: localTransportCost,
        activities: activitiesCost,
        shopping: shoppingCost,
        total: calculatedTotal,
        perPerson: Math.round(calculatedTotal / travelers),
        remaining,
        isOverBudget,
        totalBudget
      }
    }
  }, [travelers, duration, accommodationType, transportMode, selectedDestinations, totalBudget, allocationMode, budgetAllocation, customCosts])

  const updateBudgetAllocation = (key, value) => {
    const numValue = parseFloat(value) || 0
    setBudgetAllocation(prev => {
      const newAllocation = { ...prev, [key]: Math.max(0, Math.min(100, numValue)) }
      // Ensure total doesn't exceed 100%
      const total = Object.values(newAllocation).reduce((sum, val) => sum + val, 0)
      if (total > 100) {
        // Scale down proportionally
        Object.keys(newAllocation).forEach(k => {
          newAllocation[k] = (newAllocation[k] / total) * 100
        })
      }
      return newAllocation
    })
  }

  const updateCustomCost = (key, value) => {
    setCustomCosts(prev => ({
      ...prev,
      [key]: value ? parseFloat(value) : null
    }))
  }

  return {
    travelers,
    duration,
    accommodationType,
    transportMode,
    selectedDestinations, // Now comes from shared trip state
    totalBudget,
    budgetAllocation,
    allocationMode,
    customCosts,
    setTravelers,
    setDuration: (newDuration) => {
      // Update shared state so trip planner is also updated
      updateSharedState({ tripDuration: newDuration })
    },
    setAccommodationType,
    setTransportMode,
    setSelectedDestinations: (destinations) => {
      // Update shared state so trip planner is also updated
      updateSharedState({ selectedDestinations: destinations })
    },
    setTotalBudget,
    setAllocationMode,
    updateBudgetAllocation,
    updateCustomCost,
    budgetBreakdown
  }
}