// Firebase Authentication Service
import { 
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithPopup,
  GoogleAuthProvider,
  FacebookAuthProvider,
  signOut,
  sendPasswordResetEmail,
  sendEmailVerification,
  updateProfile,
  updatePassword,
  deleteUser,
  onAuthStateChanged
} from 'firebase/auth'
import { doc, setDoc, getDoc, updateDoc, deleteDoc, arrayUnion, arrayRemove } from 'firebase/firestore'
import { auth, db } from './config'

// Initialize providers
const googleProvider = new GoogleAuthProvider()
const facebookProvider = new FacebookAuthProvider()

// Configure Google provider
googleProvider.setCustomParameters({
  prompt: 'select_account'
})

export class AuthService {
  // Create user profile in Firestore
  static async createUserProfile(user, additionalData = {}) {
    if (!user) return
    
    const userRef = doc(db, 'users', user.uid)
    const userSnapshot = await getDoc(userRef)
    
    if (!userSnapshot.exists()) {
      const { displayName, email, photoURL } = user
      const createdAt = new Date()
      
      try {
        await setDoc(userRef, {
          displayName: displayName || '',
          email: email || '',
          photoURL: photoURL || '',
          createdAt,
          preferences: {
            interests: [],
            budgetRange: 'Medium',
            travelStyle: 'Cultural'
          },
          savedTrips: [],
          submittedGems: [],
          visitedPlaceIds: [],
          emailVerified: user.emailVerified || false,
          ...additionalData
        })
      } catch (error) {
        console.error('Error creating user profile:', error)
        // Don't throw error if it's a permission error during sign-in
        // The profile will be created on next login or when user accesses profile
        if (error.code !== 'permission-denied') {
          throw error
        }
      }
    } else {
      // Update existing profile with additional data if provided
      if (Object.keys(additionalData).length > 0) {
        try {
          await updateDoc(userRef, {
            ...additionalData,
            updatedAt: new Date()
          })
        } catch (error) {
          console.error('Error updating user profile:', error)
          // Don't throw error for permission issues during sign-in
          if (error.code !== 'permission-denied') {
            throw error
          }
        }
      }
    }
    
    return userRef
  }

  // Email/Password Registration
  static async signUpWithEmailAndPassword(email, password, displayName) {
    try {
      const { user } = await createUserWithEmailAndPassword(auth, email, password)
      
      // Update user profile
      await updateProfile(user, { displayName })
      
      // Send email verification
      await sendEmailVerification(user)
      
      // Create user profile in Firestore (handle errors gracefully)
      try {
        await this.createUserProfile(user, {
          preferences: {
            interests: [],
            budgetRange: 'Medium',
            travelStyle: 'Cultural'
          },
          savedTrips: [],
          submittedGems: [],
          emailVerified: false,
          provider: 'email'
        })
      } catch (profileError) {
        console.warn('Could not create user profile in Firestore:', profileError)
        // Don't throw - user account is created, profile can be created later
      }
      
      return user
    } catch (error) {
      console.error('Error signing up:', error)
      // Provide user-friendly error messages
      if (error.code === 'auth/email-already-in-use') {
        throw new Error('This email is already registered. Please sign in instead.')
      } else if (error.code === 'auth/invalid-email') {
        throw new Error('Please enter a valid email address.')
      } else if (error.code === 'auth/weak-password') {
        throw new Error('Password is too weak. Please use at least 6 characters.')
      }
      throw error
    }
  }

  // Email/Password Sign In
  static async signInWithEmailAndPassword(email, password) {
    try {
      const { user } = await signInWithEmailAndPassword(auth, email, password)
      
      // Try to create or update user profile (don't fail sign-in if this fails)
      try {
        const userRef = doc(db, 'users', user.uid)
        const userSnapshot = await getDoc(userRef)
        
        if (userSnapshot.exists()) {
          // Update last login time if profile exists
          try {
            await updateDoc(userRef, {
              lastLoginAt: new Date()
            })
          } catch (updateError) {
            console.warn('Could not update last login time:', updateError)
            // Don't throw - sign in was successful
          }
        } else {
          // Create user profile if it doesn't exist (for users who signed up before profile creation was implemented)
          try {
            await this.createUserProfile(user, {
              lastLoginAt: new Date()
            })
          } catch (createError) {
            console.warn('Could not create user profile during sign-in:', createError)
            // Don't throw - sign in was successful, profile will be created later
          }
        }
      } catch (firestoreError) {
        console.warn('Firestore operation failed during sign-in:', firestoreError)
        // Don't throw Firestore errors - authentication was successful
      }
      
      return user
    } catch (error) {
      console.error('Error signing in:', error)
      // Only throw authentication errors, not Firestore errors
      if (error.code && error.code.startsWith('auth/')) {
        throw error
      }
      // If it's a Firestore error, wrap it as an auth error or rethrow the original
      throw error
    }
  }

  // Google Sign In
  static async signInWithGoogle() {
    try {
      const { user } = await signInWithPopup(auth, googleProvider)
      
      // Create/update user profile (handle errors gracefully)
      try {
        await this.createUserProfile(user, {
          provider: 'google',
          lastLoginAt: new Date()
        })
      } catch (profileError) {
        console.warn('Could not create/update user profile:', profileError)
        // Continue even if profile creation fails - user can still sign in
      }
      
      return user
    } catch (error) {
      console.error('Error signing in with Google:', error)
      // Provide user-friendly error messages
      if (error.code === 'auth/popup-closed-by-user') {
        throw new Error('Sign in was cancelled. Please try again.')
      } else if (error.code === 'auth/popup-blocked') {
        throw new Error('Popup was blocked. Please allow popups and try again.')
      } else if (error.code === 'auth/unauthorized-domain') {
        throw new Error('Unauthorized domain. Please contact support.')
      }
      throw error
    }
  }

  // Facebook Sign In
  static async signInWithFacebook() {
    try {
      const { user } = await signInWithPopup(auth, facebookProvider)
      
      // Create/update user profile (handle errors gracefully)
      try {
        await this.createUserProfile(user, {
          provider: 'facebook',
          lastLoginAt: new Date()
        })
      } catch (profileError) {
        console.warn('Could not create/update user profile:', profileError)
        // Continue even if profile creation fails - user can still sign in
      }
      
      return user
    } catch (error) {
      console.error('Error signing in with Facebook:', error)
      // Provide user-friendly error messages
      if (error.code === 'auth/popup-closed-by-user') {
        throw new Error('Sign in was cancelled. Please try again.')
      } else if (error.code === 'auth/popup-blocked') {
        throw new Error('Popup was blocked. Please allow popups and try again.')
      } else if (error.code === 'auth/unauthorized-domain') {
        throw new Error('Unauthorized domain. Please contact support.')
      }
      throw error
    }
  }

  // Sign Out
  static async signOut() {
    try {
      await signOut(auth)
    } catch (error) {
      console.error('Error signing out:', error)
      throw error
    }
  }

  // Password Reset
  static async resetPassword(email) {
    try {
      await sendPasswordResetEmail(auth, email)
    } catch (error) {
      console.error('Error sending password reset email:', error)
      throw error
    }
  }

  // Update User Profile
  static async updateUserProfile(updates) {
    const user = auth.currentUser
    if (!user) throw new Error('No user logged in')
    
    try {
      // Update Firebase Auth profile
      if (updates.displayName || updates.photoURL) {
        await updateProfile(user, {
          displayName: updates.displayName || user.displayName,
          photoURL: updates.photoURL || user.photoURL
        })
      }
      
      // Update Firestore profile
      const userRef = doc(db, 'users', user.uid)
      await updateDoc(userRef, {
        ...updates,
        updatedAt: new Date()
      })
    } catch (error) {
      console.error('Error updating profile:', error)
      throw error
    }
  }

  // Update Password
  static async updatePassword(newPassword) {
    const user = auth.currentUser
    if (!user) throw new Error('No user logged in')
    
    try {
      await updatePassword(user, newPassword)
    } catch (error) {
      console.error('Error updating password:', error)
      throw error
    }
  }

  // Delete Account
  static async deleteAccount() {
    const user = auth.currentUser
    if (!user) throw new Error('No user logged in')
    
    try {
      // Delete user profile from Firestore
      const userRef = doc(db, 'users', user.uid)
      await deleteDoc(userRef)
      
      // Delete Firebase Auth account
      await deleteUser(user)
    } catch (error) {
      console.error('Error deleting account:', error)
      throw error
    }
  }

  // Get User Profile
  static async getUserProfile(uid) {
    try {
      const userRef = doc(db, 'users', uid)
      const userSnapshot = await getDoc(userRef)
      
      if (userSnapshot.exists()) {
        return { id: userSnapshot.id, ...userSnapshot.data() }
      }
      return null
    } catch (error) {
      console.error('Error getting user profile:', error)
      throw error
    }
  }

  // Visited Places: toggle visited tag for a destination/place id
  static async toggleVisitedPlace(placeId) {
    const user = auth.currentUser
    if (!user) throw new Error('No user logged in')
    const userRef = doc(db, 'users', user.uid)
    const snapshot = await getDoc(userRef)
    const hasVisited = snapshot.exists() && Array.isArray(snapshot.data().visitedPlaceIds) && snapshot.data().visitedPlaceIds.includes(placeId)
    try {
      await updateDoc(userRef, {
        visitedPlaceIds: hasVisited ? arrayRemove(placeId) : arrayUnion(placeId),
        updatedAt: new Date()
      })
      return !hasVisited
    } catch (error) {
      console.error('Error toggling visited place:', error)
      throw error
    }
  }

  static async getVisitedPlaces(uid) {
    try {
      const userRef = doc(db, 'users', uid)
      const snapshot = await getDoc(userRef)
      if (snapshot.exists()) {
        return snapshot.data().visitedPlaceIds || []
      }
      return []
    } catch (error) {
      console.error('Error fetching visited places:', error)
      throw error
    }
  }

  // Auth State Observer
  static onAuthStateChanged(callback) {
    return onAuthStateChanged(auth, callback)
  }
}

export default AuthService