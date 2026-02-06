'use client'

import { motion } from 'framer-motion'
import { RefreshCw, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react'
import clsx from 'clsx'
import type { CrawlStatus } from '@/lib/types'

interface CrawlStatusPanelProps {
  statuses: CrawlStatus[]
  onTriggerCrawl: (source: 'crexi' | 'loopnet') => void
}

export default function CrawlStatusPanel({
  statuses,
  onTriggerCrawl,
}: CrawlStatusPanelProps) {
  const formatTime = (iso: string) => {
    const d = new Date(iso)
    return d.toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    })
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.1 }}
      className="glass rounded-2xl p-4"
    >
      <div className="flex items-center gap-2 mb-3">
        <RefreshCw className="w-4 h-4 text-indigo-400" />
        <h2 className="text-sm font-semibold">Crawl Status</h2>
      </div>

      <div className="space-y-3">
        {statuses.map((crawl) => (
          <div
            key={crawl.source}
            className="p-3 rounded-xl bg-white/[0.02] border border-white/[0.04]"
          >
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <span
                  className={clsx(
                    'px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider',
                    crawl.source === 'crexi'
                      ? 'bg-indigo-500/20 text-indigo-300'
                      : 'bg-teal-500/20 text-teal-300'
                  )}
                >
                  {crawl.source}
                </span>
                <StatusIcon status={crawl.status} />
              </div>
              <button
                onClick={() => onTriggerCrawl(crawl.source)}
                disabled={crawl.status === 'crawling'}
                className="p-1.5 rounded-lg hover:bg-white/[0.04] text-white/40 hover:text-white/70 transition-colors disabled:opacity-30"
                title="Trigger crawl"
              >
                <RefreshCw
                  className={clsx(
                    'w-3.5 h-3.5',
                    crawl.status === 'crawling' && 'animate-spin'
                  )}
                />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2 text-[11px]">
              <div>
                <span className="text-white/25">Last crawl</span>
                <p className="text-white/60 font-medium">
                  {formatTime(crawl.lastCrawl)}
                </p>
              </div>
              <div>
                <span className="text-white/25">Next crawl</span>
                <p className="text-white/60 font-medium">
                  {formatTime(crawl.nextCrawl)}
                </p>
              </div>
              <div>
                <span className="text-white/25">Total listings</span>
                <p className="text-white/80 font-semibold">
                  {crawl.totalListings}
                </p>
              </div>
              <div>
                <span className="text-white/25">New today</span>
                <p className="text-emerald-400 font-semibold">
                  +{crawl.newListings}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-3 p-2.5 rounded-lg bg-indigo-500/[0.05] border border-indigo-500/10">
        <p className="text-[10px] text-indigo-300/60 leading-relaxed">
          Crawlers run every 6 hours. Data is sourced from Crexi and Loopnet
          commercial listings. QOZ eligibility is verified against IRS
          designated census tracts.
        </p>
      </div>
    </motion.div>
  )
}

function StatusIcon({ status }: { status: CrawlStatus['status'] }) {
  switch (status) {
    case 'idle':
      return <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
    case 'crawling':
      return <Loader2 className="w-3.5 h-3.5 text-amber-400 animate-spin" />
    case 'error':
      return <AlertCircle className="w-3.5 h-3.5 text-red-400" />
  }
}
