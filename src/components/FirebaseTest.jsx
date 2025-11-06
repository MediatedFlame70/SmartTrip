import React, { useEffect, useState } from 'react'
import { auth, db } from '../firebase/config'
import { signInWithEmailAndPassword } from 'firebase/auth'
import { collection, addDoc } from 'firebase/firestore'

const FirebaseTest = () => {
  const [status, setStatus] = useState({
    config: 'checking',
    auth: 'checking',
    firestore: 'checking'
  })

  useEffect(() => {
    const runTests = async () => {
      // Test 1: Check configuration
      try {
        console.log('Firebase config:', {
          apiKey: import.meta.env.VITE_FIREBASE_API_KEY ? 'Set' : 'Missing',
          authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
          projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID
        })
        
        if (!import.meta.env.VITE_FIREBASE_API_KEY) {
          throw new Error('Firebase API key missing')
        }
        
        setStatus(prev => ({ ...prev, config: 'success' }))
      } catch (error) {
        console.error('Config test failed:', error)
        setStatus(prev => ({ ...prev, config: 'error' }))
      }

      // Test 2: Check Auth
      try {
        console.log('Auth instance:', auth)
        console.log('Current user:', auth.currentUser)
        
        // Try a test authentication (this should fail gracefully)
        try {
          await signInWithEmailAndPassword(auth, 'test@test.com', 'wrongpassword')
        } catch (authError) {
          if (authError.code === 'auth/user-not-found' || 
              authError.code === 'auth/wrong-password' || 
              authError.code === 'auth/invalid-credential' ||
              authError.code === 'auth/invalid-email') {
            console.log('Auth is working (expected error):', authError.code)
            setStatus(prev => ({ ...prev, auth: 'success' }))
          } else {
            throw authError
          }
        }
      } catch (error) {
        console.error('Auth test failed:', error)
        setStatus(prev => ({ ...prev, auth: 'error' }))
      }

      // Test 3: Check Firestore
      try {
        console.log('Firestore instance:', db)
        
        // Try to add a test document (this might fail due to rules, which is OK)
        try {
          const testDoc = await addDoc(collection(db, 'test'), { 
            message: 'test',
            timestamp: new Date()
          })
          console.log('Firestore write successful:', testDoc.id)
          setStatus(prev => ({ ...prev, firestore: 'success' }))
        } catch (firestoreError) {
          if (firestoreError.code === 'permission-denied') {
            console.log('Firestore is working (permission denied is expected)')
            setStatus(prev => ({ ...prev, firestore: 'success' }))
          } else {
            throw firestoreError
          }
        }
      } catch (error) {
        console.error('Firestore test failed:', error)
        setStatus(prev => ({ ...prev, firestore: 'error' }))
      }
    }

    runTests()
  }, [])

  const getStatusColor = (status) => {
    switch (status) {
      case 'success': return 'text-green-600'
      case 'error': return 'text-red-600'
      default: return 'text-yellow-600'
    }
  }

  const getStatusText = (status) => {
    switch (status) {
      case 'success': return '✅ Working'
      case 'error': return '❌ Error'
      default: return '⏳ Checking...'
    }
  }

  return (
    <div className="fixed top-4 right-4 bg-white p-4 rounded-lg shadow-lg border z-50">
      <h3 className="font-bold text-sm mb-2">Firebase Status</h3>
      <div className="space-y-1 text-xs">
        <div className={getStatusColor(status.config)}>
          Config: {getStatusText(status.config)}
        </div>
        <div className={getStatusColor(status.auth)}>
          Auth: {getStatusText(status.auth)}
        </div>
        <div className={getStatusColor(status.firestore)}>
          Firestore: {getStatusText(status.firestore)}
        </div>
      </div>
    </div>
  )
}

export default FirebaseTest