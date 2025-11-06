import React, { useState } from 'react'
import { Upload, Database, CheckCircle, XCircle } from 'lucide-react'
import { uploadDestinationsToFirestore, uploadPlacesToFirestore, parseCityData, parsePlacesData } from '../utils/dataProcessor'

const DataSeeder = () => {
  const [uploading, setUploading] = useState(false)
  const [results, setResults] = useState(null)
  const [error, setError] = useState(null)

  const handleUploadSampleData = async () => {
    setUploading(true)
    setError(null)
    
    try {
      // Sample destinations data (from our processed CSV)
      const sampleDestinations = [
        {
          id: 'manali',
          name: 'Manali',
          region: 'North India',
          state: 'Himachal Pradesh',
          type: 'Hill Station',
          rating: 4.5,
          idealDuration: '2-4 days',
          bestTimeToVisit: 'October-June',
          description: 'One of the most popular hill stations in Himachal, Manali offers magnificent views of the Pir Panjal and Dhauladhar ranges.',
          highlights: ['Mountain Views', 'Adventure Sports', 'Cultural Experience', 'Scenic Beauty'],
          activities: ['Trekking', 'Paragliding', 'River Rafting', 'Skiing', 'Sightseeing'],
          cost: {
            budget: '₹2000-3000/day',
            midRange: '₹3000-5000/day',
            luxury: '₹5000+/day'
          },
          coordinates: { lat: 32.2396, lng: 77.1887 },
          createdAt: new Date(),
          updatedAt: new Date()
        },
        {
          id: 'jaipur',
          name: 'Jaipur',
          region: 'West India',
          state: 'Rajasthan',
          type: 'Heritage City',
          rating: 4.4,
          idealDuration: '2-3 days',
          bestTimeToVisit: 'November-March',
          description: 'The Pink City and capital of Rajasthan, famous for its magnificent forts, palaces, and rich royal heritage.',
          highlights: ['Royal Palaces', 'Heritage Architecture', 'Cultural Experience', 'Shopping'],
          activities: ['Palace Tours', 'Heritage Walks', 'Shopping', 'Photography'],
          cost: {
            budget: '₹2000-3000/day',
            midRange: '₹3000-5000/day',
            luxury: '₹5000+/day'
          },
          coordinates: { lat: 26.9124, lng: 75.7873 },
          createdAt: new Date(),
          updatedAt: new Date()
        }
      ]

      const samplePlaces = [
        {
          id: 'amber-fort',
          name: 'Amber Fort',
          city: 'Jaipur',
          rating: 4.6,
          distance: '11 km from city center',
          category: 'Historical Sites',
          description: 'A magnificent fort complex known for its artistic Hindu style elements and stunning architecture.',
          entryFee: '₹200 Indians, ₹550 Foreigners',
          timings: '8:00 AM - 6:00 PM',
          createdAt: new Date(),
          updatedAt: new Date()
        },
        {
          id: 'solang-valley',
          name: 'Solang Valley',
          city: 'Manali',
          rating: 4.6,
          distance: '8 km from city center',
          category: 'Adventure Sports',
          description: 'Popular destination for adventure sports and skiing during winters.',
          entryFee: 'Free (Activities charged separately)',
          timings: '6:00 AM - 6:00 PM',
          createdAt: new Date(),
          updatedAt: new Date()
        }
      ]

      // Upload destinations
      const destinationResult = await uploadDestinationsToFirestore(sampleDestinations)
      
      // Upload places
      const placesResult = await uploadPlacesToFirestore(samplePlaces)

      setResults({
        destinations: destinationResult,
        places: placesResult
      })

    } catch (error) {
      console.error('Upload failed:', error)
      setError(error.message)
    } finally {
      setUploading(false)
    }
  }

  return (
    <div className="card max-w-2xl mx-auto">
      <div className="text-center mb-6">
        <Database className="h-16 w-16 text-vintage-brown mx-auto mb-4" />
        <h2 className="font-display text-2xl text-vintage-brown mb-2">
          Data Seeder
        </h2>
        <p className="text-vintage-brown/70">
          Upload sample heritage destinations and places data to Firebase
        </p>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-6">
          <div className="flex items-center">
            <XCircle className="h-5 w-5 mr-2" />
            <span>Error: {error}</span>
          </div>
        </div>
      )}

      {results && (
        <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg mb-6">
          <div className="flex items-center">
            <CheckCircle className="h-5 w-5 mr-2" />
            <div>
              <p className="font-medium">Upload Successful!</p>
              <p className="text-sm">
                Destinations: {results.destinations.count} uploaded
              </p>
              <p className="text-sm">
                Places: {results.places.count} uploaded
              </p>
            </div>
          </div>
        </div>
      )}

      <div className="space-y-4">
        <button
          onClick={handleUploadSampleData}
          disabled={uploading}
          className="btn-primary w-full py-3 text-lg disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {uploading ? (
            <div className="flex items-center justify-center">
              <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
              Uploading Data...
            </div>
          ) : (
            <div className="flex items-center justify-center">
              <Upload className="h-5 w-5 mr-2" />
              Upload Sample Data
            </div>
          )}
        </button>

        <div className="text-sm text-vintage-brown/60 space-y-2">
          <h3 className="font-medium text-vintage-brown">This will upload:</h3>
          <ul className="list-disc list-inside space-y-1">
            <li>Heritage destinations from CSV data</li>
            <li>Places and attractions for each destination</li>
            <li>Ratings, descriptions, and travel information</li>
            <li>Cost estimates and activity recommendations</li>
          </ul>
        </div>
      </div>
    </div>
  )
}

export default DataSeeder