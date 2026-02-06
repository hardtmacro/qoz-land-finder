'use client'

import { motion } from 'framer-motion'
import {
  X,
  MapPin,
  Ruler,
  DollarSign,
  Shield,
  ExternalLink,
  Building2,
  Clock,
  Hash,
  TrendingUp,
  Calendar,
  Bookmark,
  Share2,
} from 'lucide-react'
import type { Property } from '@/lib/types'

interface PropertyDetailProps {
  property: Property
  onClose: () => void
}

export default function PropertyDetail({
  property,
  onClose,
}: PropertyDetailProps) {
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
    }).format(price)
  }

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    })
  }

  const pricePerAcre = formatPrice(Math.round(property.price / property.acreage))

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-center justify-center p-4"
    >
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
      />

      {/* Modal */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        className="relative w-full max-w-2xl glass rounded-2xl overflow-hidden max-h-[90vh] overflow-y-auto glow-md"
      >
        {/* Gradient header */}
        <div className="relative h-32 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-indigo-600/40 via-purple-600/30 to-pink-600/20" />
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAwIDEwIEwgNDAgMTAgTSAxMCAwIEwgMTAgNDAiIGZpbGw9Im5vbmUiIHN0cm9rZT0icmdiYSgyNTUsMjU1LDI1NSwwLjAzKSIgc3Ryb2tlLXdpZHRoPSIxIi8+PC9wYXR0ZXJuPjwvZGVmcz48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ1cmwoI2dyaWQpIi8+PC9zdmc+')] opacity-50" />
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-8 h-8 rounded-lg bg-black/40 flex items-center justify-center text-white/70 hover:text-white hover:bg-black/60 transition-colors z-10"
          >
            <X className="w-4 h-4" />
          </button>
          <div className="absolute bottom-4 left-5 flex items-center gap-2">
            {property.qozEligible && (
              <span className="flex items-center gap-1 px-2 py-0.5 rounded-md bg-emerald-500/90 text-[10px] font-bold text-white uppercase tracking-wider">
                <Shield className="w-3 h-3" />
                QOZ Eligible
              </span>
            )}
            <span className="px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider bg-indigo-500/90 text-white">
              {property.source}
            </span>
            <span
              className={`px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider ${
                property.status === 'active'
                  ? 'bg-green-500/90'
                  : property.status === 'pending'
                  ? 'bg-amber-500/90'
                  : 'bg-red-500/90'
              } text-white`}
            >
              {property.status}
            </span>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Title */}
          <div>
            <h2 className="text-xl font-bold text-white mb-1">
              {property.title}
            </h2>
            <div className="flex items-center gap-1.5 text-sm text-white/40">
              <MapPin className="w-4 h-4" />
              {property.address}, {property.city}, {property.state}{' '}
              {property.zip}
            </div>
          </div>

          {/* Price cards */}
          <div className="grid grid-cols-3 gap-3">
            <div className="p-4 rounded-xl bg-white/[0.03] border border-white/[0.06]">
              <div className="flex items-center gap-2 mb-1">
                <DollarSign className="w-4 h-4 text-emerald-400" />
                <span className="text-[10px] text-white/30 uppercase tracking-wider">Asking Price</span>
              </div>
              <p className="text-lg font-bold">{formatPrice(property.price)}</p>
            </div>
            <div className="p-4 rounded-xl bg-white/[0.03] border border-white/[0.06]">
              <div className="flex items-center gap-2 mb-1">
                <Ruler className="w-4 h-4 text-indigo-400" />
                <span className="text-[10px] text-white/30 uppercase tracking-wider">Acreage</span>
              </div>
              <p className="text-lg font-bold">{property.acreage.toFixed(1)} ac</p>
            </div>
            <div className="p-4 rounded-xl bg-white/[0.03] border border-white/[0.06]">
              <div className="flex items-center gap-2 mb-1">
                <TrendingUp className="w-4 h-4 text-amber-400" />
                <span className="text-[10px] text-white/30 uppercase tracking-wider">Price/Acre</span>
              </div>
              <p className="text-lg font-bold">{pricePerAcre}</p>
            </div>
          </div>

          {/* Details grid */}
          <div className="space-y-3">
            <h3 className="text-sm font-semibold">Property Details</h3>
            <div className="grid grid-cols-2 gap-3">
              <DetailRow icon={<Building2 className="w-4 h-4" />} label="Zoning" value={property.zoning} />
              <DetailRow icon={<Building2 className="w-4 h-4" />} label="Type" value={property.propertyType} />
              <DetailRow icon={<MapPin className="w-4 h-4" />} label="Distance" value={`${property.distanceFromAlpharetta.toFixed(1)} mi from Alpharetta`} />
              <DetailRow icon={<Calendar className="w-4 h-4" />} label="Listed" value={formatDate(property.listedDate)} />
              <DetailRow icon={<Clock className="w-4 h-4" />} label="Updated" value={formatDate(property.lastUpdated)} />
              <DetailRow icon={<Hash className="w-4 h-4" />} label="Tract ID" value={property.tractId} />
            </div>
          </div>

          {/* QOZ Info */}
          {property.qozEligible && (
            <div className="p-4 rounded-xl bg-emerald-500/[0.07] border border-emerald-500/20">
              <div className="flex items-center gap-2 mb-2">
                <Shield className="w-4 h-4 text-emerald-400" />
                <h3 className="text-sm font-semibold text-emerald-300">
                  QOZ 2.0 Qualification
                </h3>
              </div>
              <p className="text-sm text-white/60 leading-relaxed">
                <span className="text-white font-medium">
                  {property.qozTractDesignation}
                </span>{' '}
                &mdash; Census Tract {property.tractId}. This property is located
                within a federally designated Qualified Opportunity Zone, eligible
                for QOZ 2.0 tax incentives including capital gains deferral and
                potential exclusion.
              </p>
            </div>
          )}

          {/* Actions */}
          <div className="flex gap-3 pt-2">
            <button className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 text-sm font-semibold shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/40 transition-shadow">
              <ExternalLink className="w-4 h-4" />
              View on {property.source === 'crexi' ? 'CREXI' : 'LoopNet'}
            </button>
            <button className="p-3 rounded-xl bg-white/[0.04] border border-white/[0.08] hover:bg-white/[0.08] transition-colors">
              <Bookmark className="w-4 h-4 text-white/60" />
            </button>
            <button className="p-3 rounded-xl bg-white/[0.04] border border-white/[0.08] hover:bg-white/[0.08] transition-colors">
              <Share2 className="w-4 h-4 text-white/60" />
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}

function DetailRow({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode
  label: string
  value: string
}) {
  return (
    <div className="flex items-center gap-3 p-3 rounded-lg bg-white/[0.02]">
      <span className="text-white/25">{icon}</span>
      <div>
        <p className="text-[9px] text-white/25 uppercase tracking-wider">
          {label}
        </p>
        <p className="text-sm text-white/70 font-medium">{value}</p>
      </div>
    </div>
  )
}
