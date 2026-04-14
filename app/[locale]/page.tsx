import fs from 'fs'
import path from 'path'
import AirspaceCard from '@/components/AirspaceCard'
import NoticeCard from '@/components/NoticeCard'
import { setRequestLocale, getTranslations } from 'next-intl/server'

import type { Metadata } from 'next'
export const metadata: Metadata = {
  title: 'No-Fly Regions | Real-Time Conflict Intelligence',
  description: 'Tracking active no-fly zones, airspace restrictions, and aviation safety warnings in conflict-affected areas worldwide',
  keywords: 'no-fly zone, airspace restrictions, conflict airspace, aviation safety, flight ban, airspace closure',
}

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  setRequestLocale(locale)
  const t = await getTranslations()

  const airspace = JSON.parse(fs.readFileSync(path.join(process.cwd(), 'public/data/airspace.json'), 'utf8'))
  const notices = JSON.parse(fs.readFileSync(path.join(process.cwd(), 'public/data/notices.json'), 'utf8'))

  const closed = airspace.filter((a: any) => a.risk_level === 'closed')
  const highRisk = airspace.filter((a: any) => a.risk_level === 'high-risk')
  const elevated = airspace.filter((a: any) => a.risk_level === 'elevated')

  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-br from-slate-900 via-slate-800 to-zinc-900 text-white py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <p className="text-sky-400 text-xs font-bold uppercase tracking-widest mb-3">✈ Aviation Risk Intelligence</p>
          <div className="flex flex-col lg:flex-row lg:items-end gap-8">
            <div>
              <h1 className="text-4xl font-extrabold mb-4">{t('home.title')}</h1>
              <p className="text-slate-300 text-lg max-w-2xl">Airspace closures and high-risk zones caused by active conflicts.</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <div className="bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-center">
                <div className="text-3xl font-black text-red-400">{closed.length}</div>
                <div className="text-xs text-slate-400 mt-1">Closed Airspaces</div>
              </div>
              <div className="bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-center">
                <div className="text-3xl font-black text-orange-400">{highRisk.length}</div>
                <div className="text-xs text-slate-400 mt-1">High-Risk</div>
              </div>
              <div className="bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-center">
                <div className="text-3xl font-black text-sky-400">{notices.length}</div>
                <div className="text-xs text-slate-400 mt-1">Recent Notices</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 py-8 space-y-10">
        {/* Warning banner */}
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 flex items-start gap-3">
          <span className="text-amber-500 text-lg flex-shrink-0">⚠️</span>
          <p className="text-amber-800 text-sm">This site is for informational purposes only. Always consult official NOTAMs, EASA/FAA advisories, and your airline before flight planning.</p>
        </div>

        {closed.length > 0 && (
          <div>
            <h2 className="text-xl font-bold text-slate-900 mb-1">Closed Airspaces</h2>
            <p className="text-slate-500 text-sm mb-4">{closed.length} regions with complete or near-complete commercial flight bans</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {closed.map((a: any) => <AirspaceCard key={a.iso} country={a} />)}
            </div>
          </div>
        )}

        {highRisk.length > 0 && (
          <div>
            <h2 className="text-xl font-bold text-slate-900 mb-1">High Risk Zones</h2>
            <p className="text-slate-500 text-sm mb-4">{highRisk.length} regions with active advisories and significant flight suspensions</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {highRisk.map((a: any) => <AirspaceCard key={a.iso} country={a} />)}
            </div>
          </div>
        )}

        {elevated.length > 0 && (
          <div>
            <h2 className="text-xl font-bold text-slate-900 mb-1">Elevated Risk</h2>
            <p className="text-slate-500 text-sm mb-4">{elevated.length} regions with caution advisories and partial restrictions</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {elevated.map((a: any) => <AirspaceCard key={a.iso} country={a} />)}
            </div>
          </div>
        )}

        <div>
          <h2 className="text-xl font-bold text-slate-900 mb-1">Recent Aviation Notices</h2>
          <p className="text-slate-500 text-sm mb-4">Latest NOTAM and advisory updates from ICAO, EASA, and FAA</p>
          <div className="space-y-3">
            {notices.slice(0, 6).map((n: any) => <NoticeCard key={n.id} notice={n} />)}
          </div>
        </div>
      </div>
    </div>
  )
}
