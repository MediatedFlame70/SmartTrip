import React, { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X, MapPin, Sun, Moon, User, LogOut } from 'lucide-react'
import { useAuth } from '../firebase/AuthProvider'

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [isSepia, setIsSepia] = useState(false)
  const [showUserMenu, setShowUserMenu] = useState(false)
  const location = useLocation()
  const { currentUser, signOut } = useAuth()

  const navigation = [
    { name: 'Home', href: '/' },
    { name: 'Destinations', href: '/destinations' },
    { name: 'Planner', href: '/planner' },
    { name: 'Budget', href: '/budget' },
    { name: 'Hidden Gems', href: '/hidden-gems' },
    { name: 'About', href: '/about' },
    { name: 'Contact', href: '/contact' },
  ]

  const toggleSepia = () => {
    setIsSepia(!isSepia)
    document.body.classList.toggle('sepia-mode')
  }

  const handleSignOut = async () => {
    try {
      await signOut()
      setShowUserMenu(false)
    } catch (error) {
      console.error('Error signing out:', error)
    }
  }

  return (
    <nav className={`vintage-nav sticky top-0 z-50 ${isSepia ? 'sepia-mode' : ''}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <MapPin className="h-8 w-8 text-vintage-brown" />
            <span className="vintage-heading text-xl font-bold text-vintage-dark-brown">
              Heritage Explorer
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${
                    location.pathname === item.href
                      ? 'bg-vintage-brown text-vintage-cream'
                      : 'text-vintage-dark-brown hover:bg-vintage-beige hover:text-vintage-brown'
                  }`}
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Right side: Theme Toggle, User Menu, Mobile menu button */}
          <div className="flex items-center space-x-4">
            {/* Theme Toggle */}
            <button
              onClick={toggleSepia}
              className="p-2 rounded-md text-vintage-brown hover:bg-vintage-beige transition-colors"
              title={isSepia ? 'Normal Mode' : 'Sepia Mode'}
            >
              {isSepia ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </button>

            {/* User Authentication */}
            {currentUser ? (
              <div className="relative">
                <button
                  onClick={() => setShowUserMenu(!showUserMenu)}
                  className="flex items-center space-x-2 p-2 rounded-md text-vintage-brown hover:bg-vintage-beige transition-colors"
                >
                  {currentUser.photoURL ? (
                    <img
                      src={currentUser.photoURL}
                      alt="Profile"
                      className="w-6 h-6 rounded-full"
                    />
                  ) : (
                    <User className="h-5 w-5" />
                  )}
                  <span className="hidden sm:block text-sm font-medium">
                    {currentUser.displayName || 'User'}
                  </span>
                </button>

                {/* User Dropdown Menu */}
                {showUserMenu && (
                  <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-vintage-beige">
                    <div className="py-1">
                      <Link
                        to="/profile"
                        className="flex items-center px-4 py-2 text-sm text-vintage-dark-brown hover:bg-vintage-sepia"
                        onClick={() => setShowUserMenu(false)}
                      >
                        <User className="h-4 w-4 mr-2" />
                        My Profile
                      </Link>
                      <button
                        onClick={handleSignOut}
                        className="flex items-center w-full px-4 py-2 text-sm text-vintage-dark-brown hover:bg-vintage-sepia"
                      >
                        <LogOut className="h-4 w-4 mr-2" />
                        Sign Out
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="hidden md:flex items-center space-x-2">
                <Link
                  to="/signin"
                  className="px-4 py-2 text-sm font-medium text-vintage-brown hover:text-vintage-dark-brown transition-colors"
                >
                  Sign In
                </Link>
                <Link
                  to="/signup"
                  className="vintage-button px-4 py-2 rounded-md text-sm font-medium text-white hover:transform hover:scale-105 transition-all duration-200"
                >
                  Sign Up
                </Link>
              </div>
            )}
            
            {/* Mobile menu button */}
            <div className="md:hidden">
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="p-2 rounded-md text-vintage-brown hover:bg-vintage-beige transition-colors"
              >
                {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="md:hidden">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-vintage-sepia border-t border-vintage-beige">
            {navigation.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                className={`block px-3 py-2 rounded-md text-base font-medium transition-colors duration-200 ${
                  location.pathname === item.href
                    ? 'bg-vintage-brown text-vintage-cream'
                    : 'text-vintage-dark-brown hover:bg-vintage-beige hover:text-vintage-brown'
                }`}
                onClick={() => setIsOpen(false)}
              >
                {item.name}
              </Link>
            ))}
            
            {/* Mobile Auth Links */}
            {!currentUser && (
              <div className="border-t border-vintage-beige pt-3 mt-3">
                <Link
                  to="/signin"
                  className="block px-3 py-2 rounded-md text-base font-medium text-vintage-dark-brown hover:bg-vintage-beige"
                  onClick={() => setIsOpen(false)}
                >
                  Sign In
                </Link>
                <Link
                  to="/signup"
                  className="block px-3 py-2 rounded-md text-base font-medium text-vintage-dark-brown hover:bg-vintage-beige"
                  onClick={() => setIsOpen(false)}
                >
                  Sign Up
                </Link>
              </div>
            )}

            {currentUser && (
              <div className="border-t border-vintage-beige pt-3 mt-3">
                <Link
                  to="/profile"
                  className="flex items-center px-3 py-2 rounded-md text-base font-medium text-vintage-dark-brown hover:bg-vintage-beige"
                  onClick={() => setIsOpen(false)}
                >
                  <User className="h-4 w-4 mr-2" />
                  My Profile
                </Link>
                <button
                  onClick={() => {
                    handleSignOut()
                    setIsOpen(false)
                  }}
                  className="flex items-center w-full px-3 py-2 rounded-md text-base font-medium text-vintage-dark-brown hover:bg-vintage-beige"
                >
                  <LogOut className="h-4 w-4 mr-2" />
                  Sign Out
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </nav>
  )
}

export default Navbar