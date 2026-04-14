import Link from 'next/link'

interface Airspace {
  iso: string; name: string; flag: string; slug: string
  risk_level: 'closed' | 'high-risk' | 'elevated' | 'open'
  closure_status: 'closed' | 'partial' | 'open'
  conflict_link: string; description: string
  closed_since: string | null; affected_airlines: string[]
  official_source: string; source_url: string; last_updated: string
}

const riskColors = {
  'closed': { border: 'border-red-700', badge: 'bg-red-700 text-white', bg: 'bg-red-950/20' },
  'high-risk': { border: 'border-orange-700', badge: 'bg-orange-700 text-white', bg: 'bg-orange-950/20' },
  'elevated': { border: 'border-yellow-700', badge: 'bg-yellow-700 text-black', bg: 'bg-yellow-950/20' },
  'open': { border: 'border-green-700', badge: 'bg-green-700 text-white', bg: 'bg-green-950/20' },
}

export default function AirspaceCard({ airspace }: { airspace: Airspace }) {
  const colors = riskColors[airspace.risk_level]
  return (
    <div className={`rounded-lg border ${colors.border} ${colors.bg} p-4`}>
      <div className="flex items-start justify-between gap-2 mb-2">
        <div className="flex items-center gap-2">
          <span className="text-3xl">{airspace.flag}</span>
          <div>
            <h3 className="font-bold text-white">{airspace.name}</h3>
            <p className="text-xs text-gray-400">{airspace.conflict_link}</p>
          </div>
        </div>
        <span className={`text-xs px-2 py-0.5 rounded-full font-bold uppercase ${colors.badge} whitespace-nowrap`}>
          {airspace.risk_level}
        </span>
      </div>

      <p className="text-xs text-gray-300 mb-2 line-clamp-2">{airspace.description}</p>

      <div className="flex items-center justify-between mt-2">
        <div className="flex items-center gap-2 text-xs">
          <span className={`px-2 py-0.5 rounded ${airspace.closure_status === 'closed' ? 'bg-red-900 text-red-200' : airspace.closure_status === 'partial' ? 'bg-orange-900 text-orange-200' : 'bg-green-900 text-green-200'}`}>
            {airspace.closure_status}
          </span>
          {airspace.closed_since && <span className="text-gray-500">since {airspace.closed_since}</span>}
        </div>
        <Link href={`/countries/${airspace.iso}`} className="text-xs text-blue-400 hover:underline">Details →</Link>
      </div>

      <p className="text-xs text-gray-600 mt-1">Updated: {airspace.last_updated}</p>
    </div>
  )
}
