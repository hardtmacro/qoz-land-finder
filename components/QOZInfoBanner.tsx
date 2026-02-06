'use client'

import { motion } from 'framer-motion'
import { Shield, Info, ExternalLink } from 'lucide-react'
import { useState } from 'react'

export default function QOZInfoBanner() {
  const [expanded, setExpanded] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="glass rounded-2xl overflow-hidden"
    >
      <div
        className="flex items-center justify-between p-4 cursor-pointer"
        onClick={() => setExpanded(!expanded)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') setExpanded(!expanded)
        }}
      >
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-emerald-500/15 flex items-center justify-center">
            <Shield className="w-4 h-4 text-emerald-400" />
          </div>
          <div>
            <h3 className="text-sm font-semibold">
              QOZ 2.0 Eligibility Criteria
            </h3>
            <p className="text-[11px] text-white/35">
              Qualified Opportunity Zone investment rules
            </p>
          </div>
        </div>
        <Info className="w-4 h-4 text-white/30" />
      </div>

      {expanded && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          className="px-4 pb-4 space-y-3"
        >
          <div className="grid gap-2">
            <CriteriaItem
              title="Census Tract Designation"
              description="Property must be located in an IRS-designated QOZ census tract or contiguous tract"
            />
            <CriteriaItem
              title="Investment Timeline"
              description="Capital gains must be invested within 180 days of recognition through a Qualified Opportunity Fund (QOF)"
            />
            <CriteriaItem
              title="Substantial Improvement"
              description="Original use must begin with the QOF, or property must be substantially improved (additions to basis exceed adjusted basis within 30 months)"
            />
            <CriteriaItem
              title="Holding Period Benefits"
              description="5+ years: 10% step-up in basis. 7+ years: 15% step-up. 10+ years: full exclusion of new gains"
            />
            <CriteriaItem
              title="QOZ 2.0 Extensions"
              description="Extended designation periods through 2028, expanded eligible census tracts, and enhanced reporting requirements"
            />
          </div>

          <div className="flex items-center gap-2 pt-2">
            <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-500/10 text-emerald-300 text-[11px] font-medium hover:bg-emerald-500/20 transition-colors">
              IRS QOZ Resources
              <ExternalLink className="w-3 h-3" />
            </button>
            <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/[0.04] text-white/50 text-[11px] font-medium hover:bg-white/[0.06] transition-colors">
              Census Tract Lookup
              <ExternalLink className="w-3 h-3" />
            </button>
          </div>
        </motion.div>
      )}
    </motion.div>
  )
}

function CriteriaItem({
  title,
  description,
}: {
  title: string
  description: string
}) {
  return (
    <div className="p-3 rounded-lg bg-white/[0.02] border border-white/[0.04]">
      <h4 className="text-xs font-semibold text-emerald-300/80">{title}</h4>
      <p className="text-[11px] text-white/35 mt-1 leading-relaxed">
        {description}
      </p>
    </div>
  )
}
