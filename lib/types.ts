export interface Property {
  id: string
  title: string
  address: string
  city: string
  state: string
  zip: string
  price: number
  acreage: number
  zoning: string
  tractId: string
  source: 'crexi' | 'loopnet'
  qozEligible: boolean
  qozTractDesignation: string
  distanceFromAlpharetta: number
  listingUrl: string
  imageUrl: string
  listedDate: string
  lastUpdated: string
  propertyType: string
  status: 'active' | 'pending' | 'sold'
}

export interface SearchFilters {
  minPrice: number
  maxPrice: number
  minAcreage: number
  maxAcreage: number
  maxDistance: number
  zoning: string[]
  source: 'all' | 'crexi' | 'loopnet'
  qozOnly: boolean
  status: 'all' | 'active' | 'pending'
  sortBy: 'price_asc' | 'price_desc' | 'acreage_desc' | 'distance_asc' | 'newest'
}

export interface SavedSearch {
  id: string
  name: string
  filters: SearchFilters
  alertEnabled: boolean
  createdAt: string
}

export interface User {
  id: string
  email: string
  name: string
  savedSearches: SavedSearch[]
}

export interface CrawlStatus {
  source: 'crexi' | 'loopnet'
  lastCrawl: string
  nextCrawl: string
  totalListings: number
  newListings: number
  status: 'idle' | 'crawling' | 'error'
}

export interface Alert {
  id: string
  propertyId: string
  propertyTitle: string
  type: 'new_listing' | 'price_change' | 'status_change'
  message: string
  timestamp: string
  read: boolean
}
