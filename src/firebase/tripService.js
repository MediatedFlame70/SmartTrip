// Trip Service for managing trips in Firestore
import { collection, addDoc, getDocs, query, where, doc, updateDoc, deleteDoc, getDoc } from 'firebase/firestore'
import { db } from './config'
import { auth } from './config'

export class TripService {
  // Save a trip to Firestore
  static async saveTrip(tripData) {
    const user = auth.currentUser
    if (!user) throw new Error('User must be logged in to save trips')
    
    try {
      const trip = {
        userId: user.uid,
        destinations: tripData.destinations,
        duration: tripData.duration,
        budget: tripData.budget,
        itinerary: tripData.itinerary || [],
        estimatedCost: tripData.estimatedCost || 0,
        status: tripData.status || 'planned', // 'planned', 'completed', 'cancelled'
        createdAt: new Date(),
        updatedAt: new Date(),
        ...tripData
      }
      
      const docRef = await addDoc(collection(db, 'trips'), trip)
      return { id: docRef.id, ...trip }
    } catch (error) {
      console.error('Error saving trip:', error)
      throw error
    }
  }

  // Get all trips for current user
  static async getUserTrips(status = null) {
    const user = auth.currentUser
    if (!user) throw new Error('User must be logged in')
    
    try {
      let q = query(collection(db, 'trips'), where('userId', '==', user.uid))
      
      if (status) {
        q = query(q, where('status', '==', status))
      }
      
      const querySnapshot = await getDocs(q)
      const trips = []
      
      querySnapshot.forEach((doc) => {
        trips.push({ id: doc.id, ...doc.data() })
      })
      
      // Sort by createdAt (newest first)
      trips.sort((a, b) => {
        const aTime = a.createdAt?.toMillis?.() || 0
        const bTime = b.createdAt?.toMillis?.() || 0
        return bTime - aTime
      })
      
      return trips
    } catch (error) {
      console.error('Error fetching trips:', error)
      throw error
    }
  }

  // Get a single trip by ID
  static async getTripById(tripId) {
    try {
      const tripRef = doc(db, 'trips', tripId)
      const tripSnap = await getDoc(tripRef)
      
      if (tripSnap.exists()) {
        return { id: tripSnap.id, ...tripSnap.data() }
      }
      return null
    } catch (error) {
      console.error('Error fetching trip:', error)
      throw error
    }
  }

  // Update trip status (e.g., mark as completed)
  static async updateTripStatus(tripId, status) {
    const user = auth.currentUser
    if (!user) throw new Error('User must be logged in')
    
    try {
      const tripRef = doc(db, 'trips', tripId)
      await updateDoc(tripRef, {
        status,
        updatedAt: new Date(),
        completedAt: status === 'completed' ? new Date() : null
      })
    } catch (error) {
      console.error('Error updating trip status:', error)
      throw error
    }
  }

  // Delete a trip
  static async deleteTrip(tripId) {
    const user = auth.currentUser
    if (!user) throw new Error('User must be logged in')
    
    try {
      const tripRef = doc(db, 'trips', tripId)
      await deleteDoc(tripRef)
    } catch (error) {
      console.error('Error deleting trip:', error)
      throw error
    }
  }

  // Complete a trip and mark all destinations as visited
  static async completeTrip(tripId) {
    const user = auth.currentUser
    if (!user) throw new Error('User must be logged in')
    
    try {
      const trip = await this.getTripById(tripId)
      if (!trip || trip.userId !== user.uid) {
        throw new Error('Trip not found or unauthorized')
      }
      
      // Update trip status
      await this.updateTripStatus(tripId, 'completed')
      
      // Return destination IDs to be marked as visited
      return trip.destinations.map(d => {
        if (typeof d === 'string') return d
        return d.id || d
      })
    } catch (error) {
      console.error('Error completing trip:', error)
      throw error
    }
  }
}

export default TripService

