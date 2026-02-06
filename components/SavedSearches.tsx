'use client'

import { motion } from 'framer-motion'
import { Bookmark, Bell, BellOff, Trash2 } from 'lucide-react'
import type { SavedSearch } from '@/lib/types'

interface SavedSearchesProps {
  searches: SavedSearch[]
  onToggleAlert: (id: string) => void
  onDelete: (id: string) => void
  onLoad: (id: string) => void
}

export default function SavedSearches({
  searches,
  onToggleAlert,
  onDelete,
  onLoad,
}: SavedSearchesProps) {
  if (searches.length === 0) return null

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.15 }}
      className="glass rounded-2xl p-4"
    >
      <div className="flex items-center gap-2 mb-3">
        <Bookmark className="w-4 h-4 text-indigo-400" />
        <h2 className="text-sm font-semibold">Saved Searches</h2>
      </div>

      <div className="space-y-2">
        {searches.map((search) => (
          <div
            key={search.id}
            className="p-3 rounded-xl bg-white/[0.02] border border-white/[0.04] hover:bg-white/[0.04] transition-colors cursor-pointer"
            onClick={() => onLoad(search.id)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') onLoad(search.id)
            }}
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium">{search.name}</span>
              <div className="flex items-center gap-1">
                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    onToggleAlert(search.id)
                  }}
                  className="p-1.5 rounded-md hover:bg-white/[0.06] transition-colors"
                  title={
                    search.alertEnabled ? 'Disable alert' : 'Enable alert'
                  }
                >
                  {search.alertEnabled ? (
                    <Bell className="w-3 h-3 text-amber-400" />
                  ) : (
                    <BellOff className="w-3 h-3 text-white/20" />
                  )}
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    onDelete(search.id)
                  }}
                  className="p-1.5 rounded-md hover:bg-red-500/10 text-white/20 hover:text-red-400 transition-colors"
                  title="Delete search"
                >
                  <Trash2 className="w-3 h-3" />
                </button>
              </div>
            </div>
            <div className="flex items-center gap-2 mt-1.5 text-[10px] text-white/25">
              <span>
                ${(search.filters.minPrice / 1000).toFixed(0)}K - $
                {(search.filters.maxPrice / 1000000).toFixed(1)}M
              </span>
              <span className="w-0.5 h-0.5 rounded-full bg-white/15" />
              <span>
                {search.filters.minAcreage}-{search.filters.maxAcreage} ac
              </span>
              <span className="w-0.5 h-0.5 rounded-full bg-white/15" />
              <span>{search.filters.maxDistance} mi</span>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  )
}
