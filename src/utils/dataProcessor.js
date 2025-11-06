// CSV Data Processing Utilities
import { collection, addDoc, getDocs, query, where, orderBy, limit } from 'firebase/firestore'
import { db } from '../firebase/config'

// Parse CSV data into structured format
export const parseCityData = (csvText) => {
  const lines = csvText.split('\n')
  const headers = lines[0].split(',')
  const cities = []

  for (let i = 1; i < lines.length; i++) {
    if (lines[i].trim()) {
      const values = parseCSVLine(lines[i])
      const city = {
        id: `city_${i}`,
        name: values[0]?.replace(/"/g, '').trim(),
        rating: parseFloat(values[1]) || 0,
        idealDuration: values[2]?.replace(/"/g, '').trim(),
        bestTimeToVisit: values[3]?.replace(/"/g, '').trim(),
        description: cleanDescription(values[4]),
        region: getRegionFromCity(values[0]?.replace(/"/g, '').trim()),
        type: 'Heritage Destination',
        imageUrl: `/images/destinations/${values[0]?.replace(/"/g, '').trim().toLowerCase().replace(/\s+/g, '-')}.jpg`,
        highlights: extractHighlights(values[4]),
        activities: extractActivities(values[4]),
        createdAt: new Date(),
        updatedAt: new Date()
      }
      cities.push(city)
    }
  }
  return cities
}

export const parsePlacesData = (csvText) => {
  const lines = csvText.split('\n')
  const places = []
  let currentCity = ''

  for (let i = 1; i < lines.length; i++) {
    if (lines[i].trim()) {
      const values = parseCSVLine(lines[i])
      if (values.length >= 4) {
        const place = {
          id: `place_${i}`,
          city: values[0]?.replace(/"/g, '').trim(),
          name: values[1]?.replace(/"/g, '').trim(),
          rating: parseFloat(values[2]) || 0,
          distance: values[3]?.replace(/"/g, '').trim(),
          description: cleanDescription(values[4]),
          category: extractCategory(values[1]?.replace(/"/g, '').trim()),
          imageUrl: `/images/places/${values[1]?.replace(/"/g, '').trim().toLowerCase().replace(/\s+/g, '-')}.jpg`,
          coordinates: null, // Can be added later
          entryFee: extractEntryFee(values[4]),
          timings: extractTimings(values[4]),
          createdAt: new Date(),
          updatedAt: new Date()
        }
        places.push(place)
      }
    }
  }
  return places
}

// Helper function to parse CSV line properly (handles quotes and commas)
const parseCSVLine = (line) => {
  const result = []
  let current = ''
  let inQuotes = false
  
  for (let i = 0; i < line.length; i++) {
    const char = line[i]
    
    if (char === '"') {
      inQuotes = !inQuotes
    } else if (char === ',' && !inQuotes) {
      result.push(current)
      current = ''
    } else {
      current += char
    }
  }
  
  result.push(current)
  return result
}

// Clean and format description text
const cleanDescription = (description) => {
  if (!description) return ''
  
  return description
    .replace(/^\[|\]$/g, '') // Remove array brackets
    .replace(/^["']|["']$/g, '') // Remove quotes
    .replace(/\\"/g, '"') // Unescape quotes
    .replace(/\s+/g, ' ') // Normalize whitespace
    .trim()
    .substring(0, 500) // Limit length
}

// Extract highlights from description
const extractHighlights = (description) => {
  const highlights = []
  const text = cleanDescription(description)
  
  // Look for common highlight patterns
  if (text.includes('tea')) highlights.push('Tea Gardens')
  if (text.includes('temple') || text.includes('monastery')) highlights.push('Religious Sites')
  if (text.includes('beach')) highlights.push('Beaches')
  if (text.includes('mountain') || text.includes('hill')) highlights.push('Mountain Views')
  if (text.includes('heritage') || text.includes('palace') || text.includes('fort')) highlights.push('Heritage Architecture')
  if (text.includes('wildlife') || text.includes('national park')) highlights.push('Wildlife')
  if (text.includes('adventure') || text.includes('trekking')) highlights.push('Adventure Sports')
  if (text.includes('cultural') || text.includes('festival')) highlights.push('Cultural Experience')
  
  return highlights.slice(0, 4) // Limit to 4 highlights
}

// Extract activities from description
const extractActivities = (description) => {
  const activities = []
  const text = cleanDescription(description).toLowerCase()
  
  if (text.includes('trekking') || text.includes('trek')) activities.push('Trekking')
  if (text.includes('boating')) activities.push('Boating')
  if (text.includes('skiing')) activities.push('Skiing')
  if (text.includes('paragliding')) activities.push('Paragliding')
  if (text.includes('rafting')) activities.push('River Rafting')
  if (text.includes('diving') || text.includes('snorkeling')) activities.push('Water Sports')
  if (text.includes('photography')) activities.push('Photography')
  if (text.includes('shopping')) activities.push('Shopping')
  if (text.includes('meditation') || text.includes('yoga')) activities.push('Yoga & Meditation')
  if (text.includes('sightseeing')) activities.push('Sightseeing')
  
  return activities.slice(0, 6) // Limit to 6 activities
}

// Get region based on city name (basic mapping)
const getRegionFromCity = (cityName) => {
  const regionMap = {
    'Manali': 'North India',
    'Leh Ladakh': 'North India', 
    'Coorg': 'South India',
    'Andaman': 'Island',
    'Lakshadweep': 'Island',
    'Goa': 'West India',
    'Udaipur': 'West India',
    'Srinagar': 'North India',
    'Gangtok': 'East India',
    'Munnar': 'South India',
    'Varkala': 'South India',
    'Mcleodganj': 'North India',
    'Rishikesh': 'North India',
    'Alleppey': 'South India',
    'Darjeeling': 'East India',
    'Nainital': 'North India',
    'Shimla': 'North India',
    'Ooty': 'South India',
    'Jaipur': 'West India'
  }
  
  return regionMap[cityName] || 'India'
}

// Extract category from place name
const extractCategory = (placeName) => {
  const name = placeName.toLowerCase()
  
  if (name.includes('temple') || name.includes('monastery') || name.includes('gurudwara')) return 'Religious Sites'
  if (name.includes('fort') || name.includes('palace') || name.includes('museum')) return 'Historical Sites'
  if (name.includes('waterfall') || name.includes('lake') || name.includes('valley')) return 'Natural Attractions'
  if (name.includes('market') || name.includes('bazaar') || name.includes('shopping')) return 'Shopping'
  if (name.includes('adventure') || name.includes('sports')) return 'Adventure Sports'
  if (name.includes('beach')) return 'Beaches'
  if (name.includes('viewpoint') || name.includes('sunset') || name.includes('sunrise')) return 'Scenic Views'
  
  return 'Attractions'
}

// Extract entry fee information (placeholder)
const extractEntryFee = (description) => {
  const text = cleanDescription(description).toLowerCase()
  
  if (text.includes('free') || text.includes('no entry fee')) return 'Free'
  if (text.includes('₹') || text.includes('rupees')) {
    const match = text.match(/₹\s*(\d+)/i)
    return match ? `₹${match[1]}` : 'Paid'
  }
  
  return 'Contact for details'
}

// Extract timing information (placeholder)
const extractTimings = (description) => {
  const text = cleanDescription(description).toLowerCase()
  
  if (text.includes('24 hours') || text.includes('all day')) return '24 Hours'
  if (text.includes('sunrise') || text.includes('dawn')) return '5:00 AM - 7:00 PM'
  if (text.includes('temple') || text.includes('monastery')) return '6:00 AM - 8:00 PM'
  
  return '9:00 AM - 6:00 PM'
}

// Upload data to Firestore
export const uploadDestinationsToFirestore = async (destinations) => {
  try {
    console.log('Uploading destinations to Firestore...')
    const destinationsRef = collection(db, 'destinations')
    
    for (const destination of destinations) {
      await addDoc(destinationsRef, destination)
      console.log(`Uploaded: ${destination.name}`)
    }
    
    console.log('All destinations uploaded successfully!')
    return { success: true, count: destinations.length }
  } catch (error) {
    console.error('Error uploading destinations:', error)
    throw error
  }
}

export const uploadPlacesToFirestore = async (places) => {
  try {
    console.log('Uploading places to Firestore...')
    const placesRef = collection(db, 'places')
    
    for (const place of places) {
      await addDoc(placesRef, place)
      console.log(`Uploaded: ${place.name} in ${place.city}`)
    }
    
    console.log('All places uploaded successfully!')
    return { success: true, count: places.length }
  } catch (error) {
    console.error('Error uploading places:', error)
    throw error
  }
}

// Fetch data from Firestore
export const fetchDestinationsFromFirestore = async (filters = {}) => {
  try {
    let destinationsQuery = collection(db, 'destinations')
    
    // Apply filters
    if (filters.region && filters.region !== 'All') {
      destinationsQuery = query(destinationsQuery, where('region', '==', filters.region))
    }
    
    if (filters.type && filters.type !== 'All') {
      destinationsQuery = query(destinationsQuery, where('type', '==', filters.type))
    }
    
    // Add ordering
    destinationsQuery = query(destinationsQuery, orderBy('rating', 'desc'))
    
    // Add limit if specified
    if (filters.limit) {
      destinationsQuery = query(destinationsQuery, limit(filters.limit))
    }
    
    const snapshot = await getDocs(destinationsQuery)
    const destinations = []
    
    snapshot.forEach((doc) => {
      destinations.push({
        id: doc.id,
        ...doc.data()
      })
    })
    
    return destinations
  } catch (error) {
    console.error('Error fetching destinations:', error)
    throw error
  }
}

export const fetchPlacesFromFirestore = async (cityName = null) => {
  try {
    let placesQuery = collection(db, 'places')
    
    if (cityName) {
      placesQuery = query(placesQuery, where('city', '==', cityName))
    }
    
    placesQuery = query(placesQuery, orderBy('rating', 'desc'))
    
    const snapshot = await getDocs(placesQuery)
    const places = []
    
    snapshot.forEach((doc) => {
      places.push({
        id: doc.id,
        ...doc.data()
      })
    })
    
    return places
  } catch (error) {
    console.error('Error fetching places:', error)
    throw error
  }
}

// Search functionality
export const searchDestinations = async (searchTerm) => {
  try {
    const destinations = await fetchDestinationsFromFirestore()
    
    return destinations.filter(destination => 
      destination.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      destination.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      destination.highlights.some(highlight => 
        highlight.toLowerCase().includes(searchTerm.toLowerCase())
      )
    )
  } catch (error) {
    console.error('Error searching destinations:', error)
    throw error
  }
}