'use client'

import { motion } from 'framer-motion'
import { TrendingUp, MapPin, Shield, Building2 } from 'lucide-react'
import type { Property } from '@/lib/types'

interface StatsBarProps {
  properties: Property[]
}

export default function StatsBar({ properties }: StatsBarProps) {
  const totalProperties = properties.length
  const qozCount = properties.filter((p) => p.qozEligible).length
  const totalAcreage = properties.reduce((sum, p) => sum + p.acreage, 0)
  const avgPrice =
    properties.length > 0
      ? properties.reduce((sum, p) => sum + p.price, 0) / properties.length
      : 0

  const stats = [
    {
      icon: <Building2 className="w-4 h-4" />,
      label: 'Properties',
      value: totalProperties.toString(),
      color: 'text-indigo-400',
      bg: 'bg-indigo-500/10',
    },
    {
      icon: <Shield className="w-4 h-4" />,
      label: 'QOZ Eligible',
      value: qozCount.toString(),
      color: 'text-emerald-400',
      bg: 'bg-emerald-500/10',
    },
    {
      icon: <MapPin className="w-4 h-4" />,
      label: 'Total Acres',
      value: totalAcreage.toFixed(1),
      color: 'text-purple-400',
      bg: 'bg-purple-500/10',
    },
    {
      icon: <TrendingUp className="w-4 h-4" />,
      label: 'Avg Price',
      value:
        avgPrice >= 1000000
          ? `$${(avgPrice / 1000000).toFixed(1)}M`
          : `$${(avgPrice / 1000).toFixed(0)}K`,
      color: 'text-amber-400',
      bg: 'bg-amber-500/10',
    },
  ]

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
      {stats.map((stat, i) => (
        <motion.div
          key={stat.label}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: i * 0.05 }}
          className="glass rounded-xl p-3 flex items-center gap-3"
        >
          <div
            className={`w-9 h-9 rounded-lg ${stat.bg} flex items-center justify-center ${stat.color}`}
          >
            {stat.icon}
          </div>
          <div>
            <div className="text-lg font-bold leading-none">{stat.value}</div>
            <div className="text-[10px] text-white/35 mt-0.5 uppercase tracking-wider">
              {stat.label}
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  )
}
