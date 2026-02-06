'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  SlidersHorizontal,
  ChevronDown,
  ChevronUp,
  RotateCcw,
  Bookmark,
} from 'lucide-react'
import clsx from 'clsx'
import type { SearchFilters } from '@/lib/types'

interface FilterPanelProps {
  filters: SearchFilters
  onChange: (filters: SearchFilters) => void
  onSaveSearch: () => void
  isLoggedIn: boolean
  resultCount: number
}

const PROPERTY_TYPES = [
  'Commercial Land',
  'Mixed-Use Land',
  'Industrial Land',
  'Development Land',
  'Retail Land',
  'Office Land',
  'Residential Land',
]

const ZONING_OPTIONS = [
  'C-1',
  'C-2',
  'MU-1',
  'M-1',
  'M-2',
  'PUD',
  'O-I',
  'R-5',
  'AG-1',
]

const SORT_OPTIONS: { value: SearchFilters['sortBy']; label: string }[] = [
  { value: 'newest', label: 'Newest First' },
  { value: 'price_asc', label: 'Price: Low to High' },
  { value: 'price_desc', label: 'Price: High to Low' },
  { value: 'acreage_desc', label: 'Acreage: High to Low' },
  { value: 'distance_asc', label: 'Distance: Nearest' },
]

export const defaultFilters: SearchFilters = {
  minPrice: 0,
  maxPrice: 10000000,
  minAcreage: 0,
  maxAcreage: 50,
  maxDistance: 10,
  zoning: [],
  source: 'all',
  qozOnly: false,
  status: 'all',
  sortBy: 'newest',
}

export default function FilterPanel({
  filters,
  onChange,
  onSaveSearch,
  isLoggedIn,
  resultCount,
}: FilterPanelProps) {
  const [expanded, setExpanded] = useState(true)

  const updateFilter = <K extends keyof SearchFilters>(
    key: K,
    value: SearchFilters[K]
  ) => {
    onChange({ ...filters, [key]: value })
  }

  const toggleZoning = (zone: string) => {
    const current = filters.zoning
    const updated = current.includes(zone)
      ? current.filter((z) => z !== zone)
      : [...current, zone]
    updateFilter('zoning', updated)
  }

  const activeFilterCount = [
    filters.minPrice > 0,
    filters.maxPrice < 10000000,
    filters.minAcreage > 0,
    filters.maxAcreage < 50,
    filters.maxDistance !== 10,
    filters.qozOnly,
    filters.source !== 'all',
    filters.status !== 'all',
    filters.zoning.length > 0,
  ].filter(Boolean).length

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="glass rounded-2xl overflow-hidden"
    >
      {/* Header */}
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full p-4 flex items-center justify-between hover:bg-white/[0.02] transition-colors"
      >
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="w-4 h-4 text-indigo-400" />
          <span className="text-sm font-semibold">Filters</span>
          {activeFilterCount > 0 && (
            <span className="w-5 h-5 rounded-full bg-indigo-500 text-white text-[10px] font-bold flex items-center justify-center">
              {activeFilterCount}
            </span>
          )}
          <span className="text-xs text-white/30 ml-1">
            {resultCount} result{resultCount !== 1 ? 's' : ''}
          </span>
        </div>
        {expanded ? (
          <ChevronUp className="w-4 h-4 text-white/40" />
        ) : (
          <ChevronDown className="w-4 h-4 text-white/40" />
        )}
      </button>

      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <div className="px-4 pb-4 space-y-5">
              {/* QOZ Toggle */}
              <label className="flex items-center gap-3 cursor-pointer group">
                <div className="relative">
                  <input
                    type="checkbox"
                    checked={filters.qozOnly}
                    onChange={(e) => updateFilter('qozOnly', e.target.checked)}
                    className="sr-only peer"
                  />
                  <div className="w-10 h-5 rounded-full bg-white/10 peer-checked:bg-emerald-500 transition-colors" />
                  <div className="absolute left-0.5 top-0.5 w-4 h-4 rounded-full bg-white shadow-sm transition-transform peer-checked:translate-x-5" />
                </div>
                <span className="text-sm text-white/60 group-hover:text-white/90 transition-colors">
                  QOZ Eligible Only
                </span>
              </label>

              {/* Price Range */}
              <div>
                <label className="text-[10px] text-white/30 uppercase tracking-wider font-medium block mb-2">
                  Price Range
                </label>
                <div className="flex gap-2 items-center">
                  <input
                    type="number"
                    value={filters.minPrice || ''}
                    onChange={(e) =>
                      updateFilter('minPrice', Number(e.target.value) || 0)
                    }
                    placeholder="Min"
                    className="w-full bg-white/[0.04] border border-white/[0.08] rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-indigo-500/50 transition-colors"
                  />
                  <span className="text-white/20 text-sm">&mdash;</span>
                  <input
                    type="number"
                    value={filters.maxPrice === 10000000 ? '' : filters.maxPrice}
                    onChange={(e) =>
                      updateFilter('maxPrice', Number(e.target.value) || 10000000)
                    }
                    placeholder="Max"
                    className="w-full bg-white/[0.04] border border-white/[0.08] rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-indigo-500/50 transition-colors"
                  />
                </div>
              </div>

              {/* Acreage Range */}
              <div>
                <label className="text-[10px] text-white/30 uppercase tracking-wider font-medium block mb-2">
                  Acreage
                </label>
                <div className="flex gap-2 items-center">
                  <input
                    type="number"
                    value={filters.minAcreage || ''}
                    onChange={(e) =>
                      updateFilter('minAcreage', Number(e.target.value) || 0)
                    }
                    placeholder="Min"
                    className="w-full bg-white/[0.04] border border-white/[0.08] rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-indigo-500/50 transition-colors"
                  />
                  <span className="text-white/20 text-sm">&mdash;</span>
                  <input
                    type="number"
                    value={filters.maxAcreage === 50 ? '' : filters.maxAcreage}
                    onChange={(e) =>
                      updateFilter('maxAcreage', Number(e.target.value) || 50)
                    }
                    placeholder="Max"
                    className="w-full bg-white/[0.04] border border-white/[0.08] rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-indigo-500/50 transition-colors"
                  />
                </div>
              </div>

              {/* Distance Slider */}
              <div>
                <label className="text-[10px] text-white/30 uppercase tracking-wider font-medium block mb-2">
                  Max Distance: {filters.maxDistance} mi from Alpharetta
                </label>
                <input
                  type="range"
                  min={1}
                  max={25}
                  value={filters.maxDistance}
                  onChange={(e) =>
                    updateFilter('maxDistance', Number(e.target.value))
                  }
                  className="w-full accent-indigo-500 h-1.5 bg-white/10 rounded-full appearance-none cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-white/20 mt-1">
                  <span>1 mi</span>
                  <span>25 mi</span>
                </div>
              </div>

              {/* Source */}
              <div>
                <label className="text-[10px] text-white/30 uppercase tracking-wider font-medium block mb-2">
                  Source
                </label>
                <div className="flex gap-2">
                  {(['all', 'crexi', 'loopnet'] as const).map((src) => (
                    <button
                      key={src}
                      onClick={() => updateFilter('source', src)}
                      className={clsx(
                        'flex-1 py-2 rounded-xl text-xs font-medium transition-all border',
                        filters.source === src
                          ? src === 'crexi'
                            ? 'bg-indigo-500/20 text-indigo-300 border-indigo-500/30'
                            : src === 'loopnet'
                            ? 'bg-teal-500/20 text-teal-300 border-teal-500/30'
                            : 'bg-white/10 text-white/80 border-white/20'
                          : 'bg-white/[0.03] text-white/40 border-white/[0.06] hover:text-white/60'
                      )}
                    >
                      {src === 'all' ? 'All' : src.toUpperCase()}
                    </button>
                  ))}
                </div>
              </div>

              {/* Status */}
              <div>
                <label className="text-[10px] text-white/30 uppercase tracking-wider font-medium block mb-2">
                  Status
                </label>
                <div className="flex gap-2">
                  {(['all', 'active', 'pending'] as const).map((s) => (
                    <button
                      key={s}
                      onClick={() => updateFilter('status', s)}
                      className={clsx(
                        'flex-1 py-2 rounded-xl text-xs font-medium transition-all border capitalize',
                        filters.status === s
                          ? 'bg-white/10 text-white/80 border-white/20'
                          : 'bg-white/[0.03] text-white/40 border-white/[0.06] hover:text-white/60'
                      )}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              {/* Zoning */}
              <div>
                <label className="text-[10px] text-white/30 uppercase tracking-wider font-medium block mb-2">
                  Zoning
                </label>
                <div className="flex flex-wrap gap-1.5">
                  {ZONING_OPTIONS.map((zone) => (
                    <button
                      key={zone}
                      onClick={() => toggleZoning(zone)}
                      className={clsx(
                        'px-2.5 py-1 rounded-lg text-[11px] font-medium transition-all border',
                        filters.zoning.includes(zone)
                          ? 'bg-indigo-500/20 text-indigo-300 border-indigo-500/30'
                          : 'bg-white/[0.03] text-white/40 border-white/[0.06] hover:text-white/60'
                      )}
                    >
                      {zone}
                    </button>
                  ))}
                </div>
              </div>

              {/* Sort */}
              <div>
                <label className="text-[10px] text-white/30 uppercase tracking-wider font-medium block mb-2">
                  Sort By
                </label>
                <select
                  value={filters.sortBy}
                  onChange={(e) =>
                    updateFilter('sortBy', e.target.value as SearchFilters['sortBy'])
                  }
                  className="w-full bg-white/[0.04] border border-white/[0.08] rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-indigo-500/50 transition-colors"
                >
                  {SORT_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Actions */}
              <div className="flex gap-2 pt-2">
                <button
                  onClick={() => onChange(defaultFilters)}
                  className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-sm font-medium text-white/60 bg-white/[0.04] border border-white/[0.08] hover:bg-white/[0.08] transition-colors"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Reset
                </button>
                {isLoggedIn && (
                  <button
                    onClick={onSaveSearch}
                    className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-sm font-medium bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/40 transition-shadow"
                  >
                    <Bookmark className="w-3.5 h-3.5" />
                    Save Search
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}
