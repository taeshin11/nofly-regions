import fs from 'fs'
import path from 'path'
import AirspaceCard from '@/components/AirspaceCard'
import NoticeCard from '@/components/NoticeCard'

export const metadata = {
  title: 'NoFly Regions — Aviation Risk & Airspace Closure Tracker',
  description: 'Track airspace closures, high-risk zones, and aviation NOTAMs by conflict zone. Ukraine, Russia, Gaza, Yemen, Sudan, and more.',
}

export default function HomePage() {
  const airspace = JSON.parse(fs.readFileSync(path.join(process.cwd(), 'public/data/airspace.json'), 'utf8'))
  const notices = JSON.parse(fs.readFileSync(path.join(process.cwd(), 'public/data/notices.json'), 'utf8'))

  const closed = airspace.filter((a: any) => a.risk_level === 'closed')
  const highRisk = airspace.filter((a: any) => a.risk_level === 'high-risk')
  const elevated = airspace.filter((a: any) => a.risk_level === 'elevated')

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-white mb-1">NoFly Regions</h1>
        <p className="text-gray-400">Aviation risk zones, airspace closures, and flight restrictions by conflict zone. Updated 2026-04-14.</p>
      </div>

      <div className="bg-yellow-950/30 border border-yellow-800 rounded-lg p-3">
        <p className="text-yellow-200 text-sm">⚠️ This site is for informational purposes only. Always consult official NOTAMs, EASA/FAA advisories, and your airline before flight planning.</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {[
          { label: 'Closed', value: closed.length, color: 'text-red-400' },
          { label: 'High Risk', value: highRisk.length, color: 'text-orange-400' },
          { label: 'Elevated', value: elevated.length, color: 'text-yellow-400' },
          { label: 'Total Tracked', value: airspace.length, color: 'text-blue-400' },
        ].map(s => (
          <div key={s.label} className="bg-gray-900 rounded-lg p-4">
            <p className="text-xs text-gray-400 uppercase tracking-wider mb-1">{s.label}</p>
            <p className={`text-3xl font-black ${s.color}`}>{s.value}</p>
          </div>
        ))}
      </div>

      {closed.length > 0 && (
        <div>
          <h2 className="text-xl font-bold text-red-400 mb-3">Closed Airspaces</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {closed.map((a: any) => <AirspaceCard key={a.iso} airspace={a} />)}
          </div>
        </div>
      )}

      {highRisk.length > 0 && (
        <div>
          <h2 className="text-xl font-bold text-orange-400 mb-3">High Risk</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {highRisk.map((a: any) => <AirspaceCard key={a.iso} airspace={a} />)}
          </div>
        </div>
      )}

      {elevated.length > 0 && (
        <div>
          <h2 className="text-xl font-bold text-yellow-400 mb-3">Elevated Risk</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {elevated.map((a: any) => <AirspaceCard key={a.iso} airspace={a} />)}
          </div>
        </div>
      )}

      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-white">Recent Aviation Notices</h2>
        </div>
        <div className="space-y-3">
          {notices.slice(0, 6).map((n: any) => <NoticeCard key={n.id} notice={n} />)}
        </div>
      </div>
    </div>
  )
}
