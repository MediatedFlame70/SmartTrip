import React from 'react'
import { Heart, Users, Award, MapPin, Book, Camera } from 'lucide-react'

const About = () => {
  const features = [
    {
      icon: MapPin,
      title: 'Curated Destinations',
      description: 'Handpicked heritage sites that showcase India\'s rich cultural tapestry.'
    },
    {
      icon: Book,
      title: 'Expert Planning',
      description: 'Intelligent itinerary generation based on your interests and preferences.'
    },
    {
      icon: Camera,
      title: 'Community Driven',
      description: 'Discover hidden gems shared by fellow heritage enthusiasts.'
    }
  ]

  const teamMembers = [
    {
      name: 'Heritage Explorer Team',
      role: 'Cultural Preservation Advocates',
      description: 'Passionate about preserving and promoting India\'s cultural heritage through technology.'
    }
  ]

  return (
    <div className="min-h-screen bg-vintage-cream py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="vintage-heading text-4xl md:text-5xl font-bold text-vintage-dark-brown mb-6">
            About Heritage Explorer
          </h1>
          <p className="text-xl text-vintage-dark-brown max-w-3xl mx-auto leading-relaxed">
            We believe that India's cultural heritage is not just history—it's a living, breathing legacy 
            that connects us to our roots and inspires future generations.
          </p>
        </div>

        {/* Mission Section */}
        <div className="vintage-card rounded-lg p-8 mb-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="vintage-heading text-3xl font-bold text-vintage-dark-brown mb-6 flex items-center">
                <Heart className="h-8 w-8 mr-3 text-vintage-brown" />
                Our Mission
              </h2>
              <p className="text-lg text-vintage-dark-brown mb-6 leading-relaxed">
                Heritage Explorer was born from a deep love for India's incredible cultural diversity. 
                We've created this platform to make heritage tourism more accessible, meaningful, and sustainable.
              </p>
              <p className="text-lg text-vintage-dark-brown mb-6 leading-relaxed">
                Our goal is to bridge the gap between ancient wisdom and modern travelers, ensuring that 
                every journey becomes a celebration of India's magnificent past and vibrant present.
              </p>
              <div className="flex items-center space-x-6 text-vintage-brown">
                <div className="text-center">
                  <div className="text-2xl font-bold">500+</div>
                  <div className="text-sm">Heritage Sites</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold">10K+</div>
                  <div className="text-sm">Happy Travelers</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold">28</div>
                  <div className="text-sm">States Covered</div>
                </div>
              </div>
            </div>
            <div className="bg-vintage-sepia rounded-lg p-8 text-center">
              <Award className="h-16 w-16 text-vintage-brown mx-auto mb-4" />
              <h3 className="vintage-heading text-xl font-semibold text-vintage-dark-brown mb-4">
                Cultural Preservation Award
              </h3>
              <p className="text-vintage-dark-brown">
                Recognized for promoting sustainable heritage tourism and supporting local communities 
                through responsible travel practices.
              </p>
            </div>
          </div>
        </div>

        {/* Features Section */}
        <div className="mb-12">
          <h2 className="vintage-heading text-3xl font-bold text-vintage-dark-brown mb-8 text-center">
            What Makes Us Special
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="vintage-card rounded-lg p-6 text-center group hover:transform hover:scale-105 transition-all duration-300">
                <feature.icon className="h-12 w-12 text-vintage-brown mx-auto mb-4 group-hover:text-vintage-dark-brown transition-colors" />
                <h3 className="vintage-heading text-xl font-semibold text-vintage-dark-brown mb-3">
                  {feature.title}
                </h3>
                <p className="text-vintage-dark-brown">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Heritage Preservation Message */}
        <div className="bg-vintage-sepia rounded-lg p-8 mb-12">
          <div className="text-center">
            <h2 className="vintage-heading text-3xl font-bold text-vintage-dark-brown mb-6">
              Preserving India's Living Heritage
            </h2>
            <div className="max-w-4xl mx-auto">
              <p className="text-lg text-vintage-dark-brown mb-6 leading-relaxed">
                India's cultural heritage spans over 5,000 years, encompassing magnificent temples, 
                ancient forts, vibrant festivals, traditional arts, and timeless wisdom. Each monument 
                tells a story, each tradition carries forward the essence of our ancestors.
              </p>
              <p className="text-lg text-vintage-dark-brown mb-6 leading-relaxed">
                Through Heritage Explorer, we're not just promoting tourism—we're fostering a deeper 
                understanding and appreciation of our cultural roots. Every trip planned through our 
                platform contributes to the preservation and promotion of these invaluable treasures.
              </p>
              <div className="bg-white rounded-lg p-6 border-l-4 border-vintage-brown">
                <p className="text-vintage-dark-brown italic">
                  "Culture is the widening of the mind and of the spirit." - Jawaharlal Nehru
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Team Section */}
        <div className="mb-12">
          <h2 className="vintage-heading text-3xl font-bold text-vintage-dark-brown mb-8 text-center">
            Our Team
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {teamMembers.map((member, index) => (
              <div key={index} className="vintage-card rounded-lg p-6 text-center">
                <div className="w-20 h-20 bg-vintage-beige rounded-full mx-auto mb-4 flex items-center justify-center">
                  <Users className="h-10 w-10 text-vintage-brown" />
                </div>
                <h3 className="vintage-heading text-xl font-semibold text-vintage-dark-brown mb-2">
                  {member.name}
                </h3>
                <p className="text-vintage-brown font-medium mb-3">
                  {member.role}
                </p>
                <p className="text-vintage-dark-brown">
                  {member.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center bg-vintage-sepia rounded-lg p-8">
          <h2 className="vintage-heading text-3xl font-bold text-vintage-dark-brown mb-4">
            Join Our Heritage Journey
          </h2>
          <p className="text-lg text-vintage-dark-brown mb-6 max-w-2xl mx-auto">
            Be part of a community that celebrates India's cultural richness. Start exploring, 
            share your discoveries, and help preserve our heritage for future generations.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/planner"
              className="vintage-button px-8 py-3 rounded-full text-white font-medium hover:transform hover:scale-105 transition-all duration-200"
            >
              Start Your Journey
            </a>
            <a
              href="/hidden-gems"
              className="px-8 py-3 rounded-full border-2 border-vintage-brown text-vintage-brown font-medium hover:bg-vintage-brown hover:text-white transition-all duration-200"
            >
              Share a Hidden Gem
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}

export default About