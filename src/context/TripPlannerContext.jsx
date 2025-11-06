import React, { createContext, useContext, useState } from 'react'
import { useNavigate } from 'react-router-dom'

const TripPlannerContext = createContext()

export const useTripPlannerContext = () => {
  const context = useContext(TripPlannerContext)
  if (!context) {
    throw new Error('useTripPlannerContext must be used within TripPlannerProvider')
  }
  return context
}

export const TripPlannerProvider = ({ children }) => {
  const [pendingDestination, setPendingDestination] = useState(null)
  const navigate = useNavigate()

  const addToTripPlanner = (destination) => {
    setPendingDestination(destination)
    navigate('/planner')
  }

  const clearPendingDestination = () => {
    setPendingDestination(null)
  }

  return (
    <TripPlannerContext.Provider value={{
      pendingDestination,
      addToTripPlanner,
      clearPendingDestination
    }}>
      {children}
    </TripPlannerContext.Provider>
  )
}

