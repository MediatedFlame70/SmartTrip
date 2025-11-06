import React, { useState } from 'react'
import { Send, Mail, Phone, MapPin, MessageCircle } from 'lucide-react'

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
    feedbackType: 'general'
  })

  const [isSubmitting, setIsSubmitting] = useState(false)

  const feedbackTypes = [
    { value: 'general', label: 'General Inquiry' },
    { value: 'bug', label: 'Report a Bug' },
    { value: 'suggestion', label: 'Feature Suggestion' },
    { value: 'destination', label: 'Destination Information' },
    { value: 'partnership', label: 'Partnership Opportunity' }
  ]

  const contactInfo = [
    {
      icon: Mail,
      title: 'Email Us',
      details: 'support@heritageexplorer.in',
      description: 'We respond within 24 hours'
    },
    {
      icon: Phone,
      title: 'Call Us',
      details: '+91 98765 43210',
      description: 'Mon-Fri, 9 AM - 6 PM IST'
    },
    {
      icon: MapPin,
      title: 'Visit Us',
      details: 'New Delhi, India',
      description: 'Heritage preservation hub'
    }
  ]

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      // Here you would save to Firebase Firestore
      console.log('Submitting feedback:', formData)
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      // Reset form
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: '',
        feedbackType: 'general'
      })
      
      alert('Thank you for your feedback! We\'ll get back to you soon.')
    } catch (error) {
      console.error('Error submitting feedback:', error)
      alert('Error submitting feedback. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen bg-vintage-cream py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="vintage-heading text-4xl md:text-5xl font-bold text-vintage-dark-brown mb-4">
            Contact Us
          </h1>
          <p className="text-lg text-vintage-dark-brown max-w-2xl mx-auto">
            We'd love to hear from you! Whether you have questions, suggestions, or just want to share 
            your heritage travel experiences, we're here to help.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div className="vintage-card rounded-lg p-8">
            <h2 className="vintage-heading text-2xl font-semibold text-vintage-dark-brown mb-6 flex items-center">
              <MessageCircle className="h-6 w-6 mr-2" />
              Send us a Message
            </h2>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-vintage-dark-brown mb-2">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => handleInputChange('name', e.target.value)}
                    placeholder="Enter your full name"
                    className="w-full px-4 py-3 border-2 border-vintage-beige rounded-lg focus:outline-none focus:border-vintage-brown transition-colors"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-vintage-dark-brown mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                    placeholder="your.email@example.com"
                    className="w-full px-4 py-3 border-2 border-vintage-beige rounded-lg focus:outline-none focus:border-vintage-brown transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-vintage-dark-brown mb-2">
                  Feedback Type
                </label>
                <select
                  value={formData.feedbackType}
                  onChange={(e) => handleInputChange('feedbackType', e.target.value)}
                  className="w-full px-4 py-3 border-2 border-vintage-beige rounded-lg focus:outline-none focus:border-vintage-brown transition-colors"
                >
                  {feedbackTypes.map((type) => (
                    <option key={type.value} value={type.value}>
                      {type.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-vintage-dark-brown mb-2">
                  Subject *
                </label>
                <input
                  type="text"
                  required
                  value={formData.subject}
                  onChange={(e) => handleInputChange('subject', e.target.value)}
                  placeholder="Brief description of your message"
                  className="w-full px-4 py-3 border-2 border-vintage-beige rounded-lg focus:outline-none focus:border-vintage-brown transition-colors"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-vintage-dark-brown mb-2">
                  Message *
                </label>
                <textarea
                  required
                  rows={6}
                  value={formData.message}
                  onChange={(e) => handleInputChange('message', e.target.value)}
                  placeholder="Tell us more about your inquiry, suggestion, or feedback..."
                  className="w-full px-4 py-3 border-2 border-vintage-beige rounded-lg focus:outline-none focus:border-vintage-brown transition-colors resize-vertical"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="vintage-button w-full py-3 px-6 rounded-lg text-white font-medium hover:transform hover:scale-105 transition-all duration-200 flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                    <span>Sending...</span>
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    <span>Send Message</span>
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Contact Information */}
          <div className="space-y-8">
            {/* Contact Details */}
            <div className="vintage-card rounded-lg p-8">
              <h2 className="vintage-heading text-2xl font-semibold text-vintage-dark-brown mb-6">
                Get in Touch
              </h2>
              
              <div className="space-y-6">
                {contactInfo.map((info, index) => (
                  <div key={index} className="flex items-start space-x-4">
                    <div className="p-3 bg-vintage-sepia rounded-lg">
                      <info.icon className="h-6 w-6 text-vintage-brown" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-vintage-dark-brown mb-1">
                        {info.title}
                      </h3>
                      <p className="text-vintage-brown font-medium">
                        {info.details}
                      </p>
                      <p className="text-sm text-vintage-dark-brown">
                        {info.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* FAQ Section */}
            <div className="vintage-card rounded-lg p-8">
              <h2 className="vintage-heading text-2xl font-semibold text-vintage-dark-brown mb-6">
                Frequently Asked Questions
              </h2>
              
              <div className="space-y-4">
                <div className="border-b border-vintage-beige pb-4">
                  <h3 className="font-semibold text-vintage-dark-brown mb-2">
                    How do I plan a trip using Heritage Explorer?
                  </h3>
                  <p className="text-sm text-vintage-dark-brown">
                    Simply visit our Trip Planner, select your destinations, duration, and interests. 
                    Our intelligent system will generate a personalized itinerary for you.
                  </p>
                </div>
                
                <div className="border-b border-vintage-beige pb-4">
                  <h3 className="font-semibold text-vintage-dark-brown mb-2">
                    Can I suggest new heritage destinations?
                  </h3>
                  <p className="text-sm text-vintage-dark-brown">
                    Absolutely! Use our Hidden Gems section to submit lesser-known cultural sites. 
                    All submissions go through a review process before being published.
                  </p>
                </div>
                
                <div className="border-b border-vintage-beige pb-4">
                  <h3 className="font-semibold text-vintage-dark-brown mb-2">
                    Is the budget calculator accurate?
                  </h3>
                  <p className="text-sm text-vintage-dark-brown">
                    Our budget estimates are based on current market rates and user feedback. 
                    Actual costs may vary depending on season, availability, and personal preferences.
                  </p>
                </div>
                
                <div>
                  <h3 className="font-semibold text-vintage-dark-brown mb-2">
                    How can I download my itinerary?
                  </h3>
                  <p className="text-sm text-vintage-dark-brown">
                    Once you've created an itinerary, you can download it as a PDF from the 
                    Trip Planner page. You can also save it to your account for future reference.
                  </p>
                </div>
              </div>
            </div>

            {/* Office Hours */}
            <div className="vintage-card rounded-lg p-8 text-center">
              <h2 className="vintage-heading text-2xl font-semibold text-vintage-dark-brown mb-4">
                Office Hours
              </h2>
              <div className="space-y-2 text-vintage-dark-brown">
                <p><strong>Monday - Friday:</strong> 9:00 AM - 6:00 PM IST</p>
                <p><strong>Saturday:</strong> 10:00 AM - 4:00 PM IST</p>
                <p><strong>Sunday:</strong> Closed</p>
              </div>
              <p className="text-sm text-vintage-brown mt-4">
                We strive to respond to all inquiries within 24 hours.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Contact