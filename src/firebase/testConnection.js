// Test Firebase connection
import { auth, db } from './config'
import { signInWithEmailAndPassword } from 'firebase/auth'
import { collection, getDocs } from 'firebase/firestore'

export const testFirebaseConnection = async () => {
  console.log('Testing Firebase connection...')
  
  // Test Auth
  console.log('Auth instance:', auth)
  console.log('Current user:', auth.currentUser)
  
  // Test Firestore
  console.log('Firestore instance:', db)
  
  // Test environment variables
  console.log('Environment variables:')
  console.log('API Key:', import.meta.env.VITE_FIREBASE_API_KEY ? 'Set' : 'Missing')
  console.log('Auth Domain:', import.meta.env.VITE_FIREBASE_AUTH_DOMAIN)
  console.log('Project ID:', import.meta.env.VITE_FIREBASE_PROJECT_ID)
  
  // Test basic auth functionality
  try {
    // This should fail gracefully if auth is working
    await signInWithEmailAndPassword(auth, 'test@test.com', 'wrongpassword')
  } catch (error) {
    console.log('Auth test error (expected):', error.code)
    if (error.code === 'auth/user-not-found' || error.code === 'auth/wrong-password' || error.code === 'auth/invalid-credential') {
      console.log('✅ Firebase Auth is working correctly')
    } else {
      console.log('❌ Firebase Auth configuration issue:', error.message)
    }
  }
  
  // Test Firestore connection
  try {
    const testCollection = collection(db, 'test')
    await getDocs(testCollection)
    console.log('✅ Firestore connection working')
  } catch (error) {
    console.log('❌ Firestore error:', error.message)
  }
}