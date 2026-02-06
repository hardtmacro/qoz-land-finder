'use client'

import { useState, useMemo, useCallback } from 'react'
import Header from '@/components/Header'
import SearchFilters from '@/components/SearchFilters'
import PropertyCard from '@/components/PropertyCard'
import CrawlStatusPanel from '@/components/CrawlStatusPanel'
import StatsBar from '@/components/StatsBar'
import AuthModal from '@/components/AuthModal'
import SavedSearches from '@/components/SavedSearches'
import QOZInfoBanner from '@/components/QOZInfoBanner'
import { mockProperties, mockCrawlStatuses } from '@/lib/mock-data'
import type { SearchFilters as SearchFiltersType, SavedSearch, CrawlStatus } from '@/lib/types'

const DEFAULT_FILTERS: SearchFiltersType = {
  minPrice: 0,
  maxPrice: 10000000,
  minAcreage: 0,
  maxAcreage: 100,
  maxDistance: 15,
  zoning: [],
  source: 'all',
  qozOnly: true,
  status: 'active',
  sortBy: 'newest',
}

export default function HomePage() {
  const [filters, setFilters] = useState<SearchFiltersType>(DEFAULT_FILTERS)
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [showAuth, setShowAuth] = useState(false)
  const [userName, setUserName] = useState('')
  const [savedSearches, setSavedSearches] = useState<SavedSearch[]>([
    {
      id: 'saved-1',
      name: 'QOZ Commercial < $5M',
      filters: {
        ...DEFAULT_FILTERS,
        maxPrice: 5000000,
        qozOnly: true,
      },
      alertEnabled: true,
      createdAt: '2026-01-15',
    },
    {
      id: 'saved-2',
      name: 'Large Parcels 10+ Acres',
      filters: {
        ...DEFAULT_FILTERS,
        minAcreage: 10,
      },
      alertEnabled: false,
      createdAt: '2026-01-20',
    },
  ])
  const [crawlStatuses, setCrawlStatuses] = useState<CrawlStatus[]>(mockCrawlStatuses)

  // Filter + sort properties
  const filteredProperties = useMemo(() => {
    let results = mockProperties.filter((p) => {
      if (filters.qozOnly && !p.qozEligible) return false
      if (p.price < filters.minPrice || p.price > filters.maxPrice) return false
      if (p.acreage < filters.minAcreage || p.acreage > filters.maxAcreage)
        return false
      if (p.distanceFromAlpharetta > filters.maxDistance) return false
      if (filters.source !== 'all' && p.source !== filters.source) return false
      if (filters.status !== 'all' && p.status !== filters.status) return false
      if (
        filters.zoning.length > 0 &&
        !filters.zoning.includes(p.zoning)
      )
        return false
      return true
    })

    // Sort
    switch (filters.sortBy) {
      case 'price_asc':
        results.sort((a, b) => a.price - b.price)
        break
      case 'price_desc':
        results.sort((a, b) => b.price - a.price)
        break
      case 'acreage_desc':
        results.sort((a, b) => b.acreage - a.acreage)
        break
      case 'distance_asc':
        results.sort((a, b) => a.distanceFromAlpharetta - b.distanceFromAlpharetta)
        break
      case 'newest':
        results.sort(
          (a, b) =>
            new Date(b.listedDate).getTime() - new Date(a.listedDate).getTime()
        )
        break
    }

    return results
  }, [filters])

  const handleAuth = useCallback((email: string, name: string) => {
    setIsLoggedIn(true)
    setUserName(name)
    setShowAuth(false)
  }, [])

  const handleLoginToggle = useCallback(() => {
    if (isLoggedIn) {
      setIsLoggedIn(false)
      setUserName('')
    } else {
      setShowAuth(true)
    }
  }, [isLoggedIn])

  const handleSaveSearch = useCallback(() => {
    const newSearch: SavedSearch = {
      id: `saved-${Date.now()}`,
      name: `Search ${savedSearches.length + 1}`,
      filters: { ...filters },
      alertEnabled: false,
      createdAt: new Date().toISOString().split('T')[0],
    }
    setSavedSearches((prev) => [...prev, newSearch])
  }, [filters, savedSearches.length])

  const handleToggleAlert = useCallback((id: string) => {
    setSavedSearches((prev) =>
      prev.map((s) =>
        s.id === id ? { ...s, alertEnabled: !s.alertEnabled } : s
      )
    )
  }, [])

  const handleDeleteSearch = useCallback((id: string) => {
    setSavedSearches((prev) => prev.filter((s) => s.id !== id))
  }, [])

  const handleLoadSearch = useCallback(
    (id: string) => {
      const search = savedSearches.find((s) => s.id === id)
      if (search) {
        setFilters(search.filters)
      }
    },
    [savedSearches]
  )

  const handleTriggerCrawl = useCallback((source: 'crexi' | 'loopnet') => {
    setCrawlStatuses((prev) =>
      prev.map((s) =>
        s.source === source ? { ...s, status: 'crawling' as const } : s
      )
    )
    // Simulate crawl completion
    setTimeout(() => {
      setCrawlStatuses((prev) =>
        prev.map((s) =>
          s.source === source
            ? {
                ...s,
                status: 'idle' as const,
                lastCrawl: new Date().toISOString(),
                newListings: s.newListings + Math.floor(Math.random() * 3),
              }
            : s
        )
      )
    }, 3000)
  }, [])

  const alertCount = savedSearches.filter((s) => s.alertEnabled).length

  return (
    <div className="min-h-screen">
      <Header
        isLoggedIn={isLoggedIn}
        onLoginToggle={handleLoginToggle}
        alertCount={alertCount}
      />

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-indigo-600/[0.07] via-transparent to-transparent" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-indigo-500/[0.08] rounded-full blur-[120px]" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 pt-8 pb-6">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-xs font-medium mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              Live Crawling — Updated Every 6 Hours
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
              Find{' '}
              <span className="gradient-text">QOZ-Eligible Land</span>
              <br />
              Near Alpharetta, GA
            </h2>
            <p className="text-sm text-white/40 mt-3 max-w-lg mx-auto leading-relaxed">
              Automated crawling of Crexi and Loopnet for commercial land and
              lots matching Qualified Opportunity Zone 2.0 investment criteria.
              {isLoggedIn && (
                <span className="text-indigo-300">
                  {' '}
                  Welcome back, {userName}.
                </span>
              )}
            </p>
          </div>

          <StatsBar properties={filteredProperties} />
        </div>
      </section>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 pb-16">
        <div className="flex flex-col lg:flex-row gap-6 mt-6">
          {/* Sidebar */}
          <aside className="w-full lg:w-80 flex-shrink-0 space-y-4">
            <SearchFilters
              filters={filters}
              onFiltersChange={setFilters}
              onSaveSearch={handleSaveSearch}
              isLoggedIn={isLoggedIn}
              resultCount={filteredProperties.length}
            />
            <CrawlStatusPanel
              statuses={crawlStatuses}
              onTriggerCrawl={handleTriggerCrawl}
            />
            {isLoggedIn && (
              <SavedSearches
                searches={savedSearches}
                onToggleAlert={handleToggleAlert}
                onDelete={handleDeleteSearch}
                onLoad={handleLoadSearch}
              />
            )}
            <QOZInfoBanner />
          </aside>

          {/* Property Grid */}
          <section className="flex-1 min-w-0">
            {filteredProperties.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-20 glass rounded-2xl">
                <div className="w-16 h-16 rounded-2xl bg-white/[0.04] flex items-center justify-center mb-4">
                  <svg
                    className="w-8 h-8 text-white/20"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                    />
                  </svg>
                </div>
                <h3 className="text-lg font-semibold text-white/60">
                  No Properties Found
                </h3>
                <p className="text-sm text-white/30 mt-1">
                  Try adjusting your filters to see more results
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                {filteredProperties.map((property, index) => (
                  <PropertyCard
                    key={property.id}
                    property={property}
                    index={index}
                  />
                ))}
              </div>
            )}
          </section>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-white/[0.04] py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-xs text-white/25">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              System Online — Data refreshed every 6 hours
            </div>
            <p className="text-[11px] text-white/15">
              QOZ Land Finder — Crexi &amp; Loopnet Aggregator — Alpharetta, GA
              Region
            </p>
          </div>
        </div>
      </footer>

      {/* Auth Modal */}
      <AuthModal
        isOpen={showAuth}
        onClose={() => setShowAuth(false)}
        onAuth={handleAuth}
      />
    </div>
  )
}
