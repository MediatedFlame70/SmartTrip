import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import HomePage from './pages/HomePage'
import Destinations from './pages/Destinations'
import TripPlanner from './pages/TripPlanner'
import BudgetPlanner from './pages/BudgetPlanner'
import HiddenGems from './pages/HiddenGems'
import About from './pages/About'
import Contact from './pages/Contact'
import SignIn from './components/auth/SignIn'
import SignUp from './components/auth/SignUp'
import ForgotPassword from './components/auth/ForgotPassword'
import UserProfile from './components/auth/UserProfile'
import ProtectedRoute from './components/auth/ProtectedRoute'
import AuthProvider from './firebase/AuthProvider'
// FirebaseTest removed as per request
import { TripPlannerProvider } from './context/TripPlannerContext'

function App() {
  return (
    <AuthProvider>
      <TripPlannerProvider>
        <div className="min-h-screen bg-vintage-cream">
        <Routes>
          {/* Public Routes */}
          <Route path="/signin" element={<SignIn />} />
          <Route path="/signup" element={<SignUp />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          
          {/* Routes with Navbar */}
          <Route path="/*" element={
            <>
              <Navbar />
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/destinations" element={<Destinations />} />
                <Route path="/about" element={<About />} />
                <Route path="/contact" element={<Contact />} />
                
                {/* Protected Routes */}
                <Route path="/planner" element={
                  <ProtectedRoute>
                    <TripPlanner />
                  </ProtectedRoute>
                } />
                <Route path="/budget" element={
                  <ProtectedRoute>
                    <BudgetPlanner />
                  </ProtectedRoute>
                } />
                <Route path="/hidden-gems" element={
                  <ProtectedRoute>
                    <HiddenGems />
                  </ProtectedRoute>
                } />
                <Route path="/profile" element={
                  <ProtectedRoute>
                    <UserProfile />
                  </ProtectedRoute>
                } />
              </Routes>
            </>
          } />
        </Routes>
        {/* Firebase test checker removed */}
      </div>
      </TripPlannerProvider>
    </AuthProvider>
  )
}

export default App