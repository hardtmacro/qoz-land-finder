'use client'

import { motion } from 'framer-motion'
import {
  SlidersHorizontal,
  ChevronDown,
  ChevronUp,
  RotateCcw,
  Bookmark,
  Shield,
} from 'lucide-react'
import { useState } from 'react'
import clsx from 'clsx'
import type { SearchFilters as SearchFiltersType } from '@/lib/types'

interface SearchFiltersProps {
  filters: SearchFiltersType
  onFiltersChange: (filters: SearchFiltersType) => void
  onSaveSearch: () => void
  isLoggedIn: boolean
  resultCount: number
}

const ZONING_OPTIONS = [
  'C-1 (Neighborhood Commercial)',
  'C-2 (Commercial)',
  'MU-1 (Mixed Use)',
  'M-1 (Light Industrial)',
  'M-2 (Heavy Industrial)',
  'O-I (Office Institutional)',
  'PUD (Planned Unit Dev)',
  'R-5 (High Density Residential)',
  'AG-1 (Agricultural)',
]

const SORT_OPTIONS: { value: SearchFiltersType['sortBy']; label: string }[] = [
  { value: 'newest', label: 'Newest First' },
  { value: 'price_asc', label: 'Price: Low to High' },
  { value: 'price_desc', label: 'Price: High to Low' },
  { value: 'acreage_desc', label: 'Largest Acreage' },
  { value: 'distance_asc', label: 'Nearest First' },
]

export default function SearchFilters({
  filters,
  onFiltersChange,
  onSaveSearch,
  isLoggedIn,
  resultCount,
}: SearchFiltersProps) {
  const [expanded, setExpanded] = useState(true)

  const updateFilter = <K extends keyof SearchFiltersType>(
    key: K,
    value: SearchFiltersType[K]
  ) => {
    onFiltersChange({ ...filters, [key]: value })
  }

  const toggleZoning = (zone: string) => {
    const current = filters.zoning
    if (current.includes(zone)) {
      updateFilter(
        'zoning',
        current.filter((z) => z !== zone)
      )
    } else {
      updateFilter('zoning', [...current, zone])
    }
  }

  const resetFilters = () => {
    onFiltersChange({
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
    })
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="glass rounded-2xl overflow-hidden"
    >
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-white/[0.06]">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-indigo-500/15 flex items-center justify-center">
            <SlidersHorizontal className="w-4 h-4 text-indigo-400" />
          </div>
          <div>
            <h2 className="text-sm font-semibold">Search Filters</h2>
            <p className="text-xs text-white/40">
              {resultCount} properties found
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={resetFilters}
            className="p-2 rounded-lg hover:bg-white/[0.04] text-white/40 hover:text-white/70 transition-colors"
            title="Reset filters"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
          {isLoggedIn && (
            <button
              onClick={onSaveSearch}
              className="p-2 rounded-lg hover:bg-white/[0.04] text-white/40 hover:text-indigo-400 transition-colors"
              title="Save search"
            >
              <Bookmark className="w-4 h-4" />
            </button>
          )}
          <button
            onClick={() => setExpanded(!expanded)}
            className="p-2 rounded-lg hover:bg-white/[0.04] text-white/40 transition-colors"
          >
            {expanded ? (
              <ChevronUp className="w-4 h-4" />
            ) : (
              <ChevronDown className="w-4 h-4" />
            )}
          </button>
        </div>
      </div>

      {expanded && (
        <div className="p-4 space-y-5">
          {/* QOZ Toggle */}
          <div className="flex items-center justify-between p-3 rounded-xl bg-emerald-500/[0.07] border border-emerald-500/20">
            <div className="flex items-center gap-2">
              <Shield className="w-4 h-4 text-emerald-400" />
              <span className="text-sm font-medium text-emerald-300">
                QOZ 2.0 Eligible Only
              </span>
            </div>
            <button
              onClick={() => updateFilter('qozOnly', !filters.qozOnly)}
              className={clsx(
                'w-11 h-6 rounded-full transition-all relative',
                filters.qozOnly
                  ? 'bg-emerald-500'
                  : 'bg-white/10'
              )}
            >
              <div
                className={clsx(
                  'absolute top-0.5 w-5 h-5 rounded-full bg-white transition-all shadow-sm',
                  filters.qozOnly ? 'left-[22px]' : 'left-0.5'
                )}
              />
            </button>
          </div>

          {/* Price Range */}
          <FilterSection title="Price Range">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-[10px] uppercase tracking-wider text-white/30 mb-1 block">
                  Min
                </label>
                <input
                  type="number"
                  value={filters.minPrice}
                  onChange={(e) =>
                    updateFilter('minPrice', Number(e.target.value))
                  }
                  className="w-full bg-white/[0.04] border border-white/[0.08] rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-indigo-500/50 transition-colors"
                  placeholder="$0"
                />
              </div>
              <div>
                <label className="text-[10px] uppercase tracking-wider text-white/30 mb-1 block">
                  Max
                </label>
                <input
                  type="number"
                  value={filters.maxPrice}
                  onChange={(e) =>
                    updateFilter('maxPrice', Number(e.target.value))
                  }
                  className="w-full bg-white/[0.04] border border-white/[0.08] rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-indigo-500/50 transition-colors"
                  placeholder="$10,000,000"
                />
              </div>
            </div>
          </FilterSection>

          {/* Acreage */}
          <FilterSection title="Acreage">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-[10px] uppercase tracking-wider text-white/30 mb-1 block">
                  Min Acres
                </label>
                <input
                  type="number"
                  value={filters.minAcreage}
                  onChange={(e) =>
                    updateFilter('minAcreage', Number(e.target.value))
                  }
                  className="w-full bg-white/[0.04] border border-white/[0.08] rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-indigo-500/50 transition-colors"
                  placeholder="0"
                />
              </div>
              <div>
                <label className="text-[10px] uppercase tracking-wider text-white/30 mb-1 block">
                  Max Acres
                </label>
                <input
                  type="number"
                  value={filters.maxAcreage}
                  onChange={(e) =>
                    updateFilter('maxAcreage', Number(e.target.value))
                  }
                  className="w-full bg-white/[0.04] border border-white/[0.08] rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-indigo-500/50 transition-colors"
                  placeholder="100"
                />
              </div>
            </div>
          </FilterSection>

          {/* Search Radius */}
          <FilterSection title={`Search Radius: ${filters.maxDistance} mi`}>
            <input
              type="range"
              min={1}
              max={30}
              value={filters.maxDistance}
              onChange={(e) =>
                updateFilter('maxDistance', Number(e.target.value))
              }
              className="w-full accent-indigo-500"
            />
            <div className="flex justify-between text-[10px] text-white/30 mt-1">
              <span>1 mi</span>
              <span>15 mi</span>
              <span>30 mi</span>
            </div>
          </FilterSection>

          {/* Source */}
          <FilterSection title="Listing Source">
            <div className="flex gap-2">
              {(['all', 'crexi', 'loopnet'] as const).map((src) => (
                <button
                  key={src}
                  onClick={() => updateFilter('source', src)}
                  className={clsx(
                    'flex-1 px-3 py-2 rounded-lg text-xs font-medium transition-all capitalize',
                    filters.source === src
                      ? 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/30'
                      : 'bg-white/[0.03] text-white/40 border border-white/[0.06] hover:text-white/60'
                  )}
                >
                  {src}
                </button>
              ))}
            </div>
          </FilterSection>

          {/* Status */}
          <FilterSection title="Listing Status">
            <div className="flex gap-2">
              {(['all', 'active', 'pending'] as const).map((s) => (
                <button
                  key={s}
                  onClick={() => updateFilter('status', s)}
                  className={clsx(
                    'flex-1 px-3 py-2 rounded-lg text-xs font-medium transition-all capitalize',
                    filters.status === s
                      ? 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/30'
                      : 'bg-white/[0.03] text-white/40 border border-white/[0.06] hover:text-white/60'
                  )}
                >
                  {s}
                </button>
              ))}
            </div>
          </FilterSection>

          {/* Zoning */}
          <FilterSection title="Zoning Types">
            <div className="flex flex-wrap gap-1.5">
              {ZONING_OPTIONS.map((zone) => (
                <button
                  key={zone}
                  onClick={() => toggleZoning(zone)}
                  className={clsx(
                    'px-2.5 py-1 rounded-md text-[11px] font-medium transition-all',
                    filters.zoning.includes(zone)
                      ? 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/30'
                      : 'bg-white/[0.03] text-white/35 border border-white/[0.06] hover:text-white/55'
                  )}
                >
                  {zone.split(' ')[0]}
                </button>
              ))}
            </div>
          </FilterSection>

          {/* Sort By */}
          <FilterSection title="Sort By">
            <select
              value={filters.sortBy}
              onChange={(e) =>
                updateFilter(
                  'sortBy',
                  e.target.value as SearchFiltersType['sortBy']
                )
              }
              className="w-full bg-white/[0.04] border border-white/[0.08] rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-indigo-500/50 transition-colors appearance-none"
            >
              {SORT_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value} className="bg-[#16161f]">
                  {opt.label}
                </option>
              ))}
            </select>
          </FilterSection>
        </div>
      )}
    </motion.div>
  )
}

function FilterSection({
  title,
  children,
}: {
  title: string
  children: React.ReactNode
}) {
  return (
    <div>
      <h3 className="text-xs font-medium text-white/50 mb-2">{title}</h3>
      {children}
    </div>
  )
}
