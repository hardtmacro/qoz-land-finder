'use client'

import { motion } from 'framer-motion'
import {
  MapPin,
  Ruler,
  DollarSign,
  Shield,
  ExternalLink,
  Building2,
  Clock,
  Hash,
} from 'lucide-react'
import clsx from 'clsx'
import type { Property } from '@/lib/types'

interface PropertyCardProps {
  property: Property
  index: number
}

export default function PropertyCard({ property, index }: PropertyCardProps) {
  const formatPrice = (price: number) => {
    if (price >= 1000000) {
      return `$${(price / 1000000).toFixed(2)}M`
    }
    return `$${(price / 1000).toFixed(0)}K`
  }

  const daysAgo = (dateStr: string) => {
    const diff = Date.now() - new Date(dateStr).getTime()
    const days = Math.floor(diff / (1000 * 60 * 60 * 24))
    if (days === 0) return 'Today'
    if (days === 1) return '1 day ago'
    return `${days} days ago`
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      whileHover={{ y: -2 }}
      className="group glass rounded-2xl overflow-hidden hover:glow-sm transition-shadow duration-300"
    >
      {/* Image placeholder / gradient header */}
      <div className="relative h-36 overflow-hidden">
        <div
          className={clsx(
            'absolute inset-0',
            property.source === 'crexi'
              ? 'bg-gradient-to-br from-indigo-600/40 via-purple-600/30 to-pink-600/20'
              : 'bg-gradient-to-br from-emerald-600/40 via-teal-600/30 to-cyan-600/20'
          )}
        />
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAwIDEwIEwgNDAgMTAgTSAxMCAwIEwgMTAgNDAiIGZpbGw9Im5vbmUiIHN0cm9rZT0icmdiYSgyNTUsMjU1LDI1NSwwLjAzKSIgc3Ryb2tlLXdpZHRoPSIxIi8+PC9wYXR0ZXJuPjwvZGVmcz48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ1cmwoI2dyaWQpIi8+PC9zdmc+')] opacity-50" />

        {/* Badges */}
        <div className="absolute top-3 left-3 flex gap-1.5">
          {property.qozEligible && (
            <span className="flex items-center gap-1 px-2 py-0.5 rounded-md bg-emerald-500/90 text-[10px] font-bold text-white uppercase tracking-wider">
              <Shield className="w-3 h-3" />
              QOZ
            </span>
          )}
          <span
            className={clsx(
              'px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider',
              property.source === 'crexi'
                ? 'bg-indigo-500/90 text-white'
                : 'bg-teal-500/90 text-white'
            )}
          >
            {property.source}
          </span>
        </div>

        <div className="absolute top-3 right-3">
          <span
            className={clsx(
              'px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider',
              property.status === 'active'
                ? 'bg-green-500/90 text-white'
                : property.status === 'pending'
                ? 'bg-amber-500/90 text-white'
                : 'bg-red-500/90 text-white'
            )}
          >
            {property.status}
          </span>
        </div>

        {/* Price overlay */}
        <div className="absolute bottom-3 left-3">
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-black/60 backdrop-blur-sm">
            <DollarSign className="w-4 h-4 text-emerald-400" />
            <span className="text-lg font-bold text-white">
              {formatPrice(property.price)}
            </span>
          </div>
        </div>

        <div className="absolute bottom-3 right-3 flex items-center gap-1 px-2 py-1 rounded-lg bg-black/60 backdrop-blur-sm text-[11px] text-white/70">
          <Ruler className="w-3 h-3" />
          {property.acreage} acres
        </div>
      </div>

      {/* Content */}
      <div className="p-4 space-y-3">
        <div>
          <h3 className="text-sm font-semibold leading-tight line-clamp-2 group-hover:text-indigo-300 transition-colors">
            {property.title}
          </h3>
          <div className="flex items-center gap-1 mt-1.5 text-xs text-white/40">
            <MapPin className="w-3 h-3" />
            {property.address}, {property.city}, {property.state}{' '}
            {property.zip}
          </div>
        </div>

        {/* Details Grid */}
        <div className="grid grid-cols-2 gap-2">
          <DetailChip
            icon={<Building2 className="w-3 h-3" />}
            label={property.zoning.split(' ')[0]}
            sublabel="Zoning"
          />
          <DetailChip
            icon={<MapPin className="w-3 h-3" />}
            label={`${property.distanceFromAlpharetta} mi`}
            sublabel="Distance"
          />
          <DetailChip
            icon={<Hash className="w-3 h-3" />}
            label={property.tractId.slice(0, 12)}
            sublabel="Tract ID"
          />
          <DetailChip
            icon={<Clock className="w-3 h-3" />}
            label={daysAgo(property.listedDate)}
            sublabel="Listed"
          />
        </div>

        {/* QOZ Designation */}
        {property.qozEligible && (
          <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-emerald-500/[0.07] border border-emerald-500/20">
            <Shield className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
            <span className="text-[11px] text-emerald-300 font-medium">
              {property.qozTractDesignation}
            </span>
          </div>
        )}

        {/* Property Type + View */}
        <div className="flex items-center justify-between pt-2 border-t border-white/[0.06]">
          <span className="text-[11px] text-white/30 font-medium">
            {property.propertyType}
          </span>
          <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-indigo-500/15 text-indigo-300 text-xs font-medium hover:bg-indigo-500/25 transition-colors">
            View Listing
            <ExternalLink className="w-3 h-3" />
          </button>
        </div>
      </div>
    </motion.div>
  )
}

function DetailChip({
  icon,
  label,
  sublabel,
}: {
  icon: React.ReactNode
  label: string
  sublabel: string
}) {
  return (
    <div className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg bg-white/[0.03]">
      <span className="text-white/30">{icon}</span>
      <div>
        <div className="text-[11px] font-medium leading-none">{label}</div>
        <div className="text-[9px] text-white/25 mt-0.5">{sublabel}</div>
      </div>
    </div>
  )
}
