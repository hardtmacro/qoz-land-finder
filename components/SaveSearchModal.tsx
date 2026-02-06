'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { X, Bookmark, Bell, BellOff } from 'lucide-react'
import type { SearchFilters } from '@/lib/types'

interface SaveSearchModalProps {
  filters: SearchFilters
  isOpen: boolean
  onClose: () => void
  onSave: (name: string, alertEnabled: boolean) => void
}

export default function SaveSearchModal({
  filters,
  isOpen,
  onClose,
  onSave,
}: SaveSearchModalProps) {
  const [name, setName] = useState('')
  const [alertEnabled, setAlertEnabled] = useState(true)

  if (!isOpen) return null

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (name.trim()) {
      onSave(name.trim(), alertEnabled)
      setName('')
    }
  }

  const activeFilters: string[] = []
  if (filters.qozOnly) activeFilters.push('QOZ Only')
  if (filters.minPrice > 0) activeFilters.push(`Min $${(filters.minPrice / 1000000).toFixed(1)}M`)
  if (filters.maxPrice < 10000000) activeFilters.push(`Max $${(filters.maxPrice / 1000000).toFixed(1)}M`)
  if (filters.minAcreage > 0) activeFilters.push(`${filters.minAcreage}+ acres`)
  if (filters.maxAcreage < 50) activeFilters.push(`< ${filters.maxAcreage} acres`)
  if (filters.source !== 'all') activeFilters.push(filters.source.toUpperCase())
  if (filters.zoning.length > 0) activeFilters.push(`${filters.zoning.length} zones`)
  activeFilters.push(`${filters.maxDistance} mi radius`)

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-center justify-center p-4"
    >
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
      />
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        className="relative w-full max-w-md glass rounded-2xl overflow-hidden"
      >
        <div className="p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Bookmark className="w-5 h-5 text-indigo-400" />
              <h2 className="text-lg font-bold">Save Search</h2>
            </div>
            <button
              onClick={onClose}
              className="w-8 h-8 rounded-lg bg-white/[0.04] flex items-center justify-center text-white/40 hover:text-white transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Filter tags */}
          <div className="flex flex-wrap gap-1.5 mb-4">
            {activeFilters.map((filter) => (
              <span
                key={filter}
                className="px-2 py-1 rounded-lg bg-white/[0.04] text-xs text-white/50 border border-white/[0.06]"
              >
                {filter}
              </span>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="text-[10px] text-white/30 uppercase tracking-wider font-medium block mb-1.5">
                Search Name
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder='e.g., "QOZ Commercial < $5M"'
                className="w-full bg-white/[0.04] border border-white/[0.08] rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-indigo-500/50 transition-colors"
                autoFocus
              />
            </div>

            <label className="flex items-center gap-3 cursor-pointer group p-3 rounded-xl bg-white/[0.02] border border-white/[0.06]">
              <div className="relative">
                <input
                  type="checkbox"
                  checked={alertEnabled}
                  onChange={(e) => setAlertEnabled(e.target.checked)}
                  className="sr-only peer"
                />
                <div className="w-10 h-5 rounded-full bg-white/10 peer-checked:bg-indigo-500 transition-colors" />
                <div className="absolute left-0.5 top-0.5 w-4 h-4 rounded-full bg-white shadow-sm transition-transform peer-checked:translate-x-5" />
              </div>
              <div className="flex-1">
                <span className="text-sm text-white/70 font-medium block">
                  Enable Alerts
                </span>
                <span className="text-[11px] text-white/30">
                  Get notified when new matching properties appear
                </span>
              </div>
              {alertEnabled ? (
                <Bell className="w-4 h-4 text-indigo-400" />
              ) : (
                <BellOff className="w-4 h-4 text-white/20" />
              )}
            </label>

            <div className="flex gap-3">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 py-2.5 rounded-xl text-sm font-medium text-white/60 bg-white/[0.04] border border-white/[0.08] hover:bg-white/[0.08] transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={!name.trim()}
                className="flex-1 py-2.5 rounded-xl text-sm font-medium bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-lg shadow-indigo-500/25 disabled:opacity-40 disabled:cursor-not-allowed"
              >
                Save Search
              </button>
            </div>
          </form>
        </div>
      </motion.div>
    </motion.div>
  )
}
