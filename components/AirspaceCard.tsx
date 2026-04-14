import Link from 'next/link'

interface Airspace {
  iso: string; name: string; flag: string; slug: string
  risk_level: 'closed' | 'high-risk' | 'elevated' | 'open'
  closure_status: 'closed' | 'partial' | 'open'
  conflict_link: string; description: string
  closed_since: string | null; affected_airlines: string[]
  official_source: string; source_url: string; last_updated: string
}

const riskTopColor: Record<string, string> = {
  'closed': 'bg-red-500',
  'high-risk': 'bg-orange-500',
  'elevated': 'bg-yellow-400',
  'open': 'bg-green-400',
}

const riskBadgeColors: Record<string, string> = {
  'closed': 'bg-red-500/10 text-red-600 ring-1 ring-inset ring-red-500/20',
  'high-risk': 'bg-orange-500/10 text-orange-600 ring-1 ring-inset ring-orange-500/20',
  'elevated': 'bg-yellow-500/10 text-yellow-700 ring-1 ring-inset ring-yellow-500/20',
  'open': 'bg-green-500/10 text-green-600 ring-1 ring-inset ring-green-500/20',
}

function RiskBadge({ level }: { level: string }) {
  return (
    <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold uppercase whitespace-nowrap ${riskBadgeColors[level] || riskBadgeColors['open']}`}>
      {level}
    </span>
  )
}

export default function AirspaceCard({ country }: { country: Airspace }) {
  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden group">
      <div className={`h-1.5 ${riskTopColor[country.risk_level]}`}></div>
      <div className="p-5">
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center gap-3">
            <span className="text-3xl">{country.flag}</span>
            <div>
              <h3 className="font-bold text-slate-900 group-hover:text-sky-600 transition-colors">{country.name}</h3>
              <span className="text-xs text-slate-500">{country.iso}</span>
            </div>
          </div>
          <RiskBadge level={country.risk_level} />
        </div>
        <p className="text-slate-600 text-sm leading-relaxed mb-4 line-clamp-2">{country.description}</p>
        {country.closure_status !== 'open' && (
          <div className="bg-red-50 border border-red-100 rounded-lg px-3 py-2 text-xs text-red-700 mb-3">
            ✈ {country.closure_status === 'closed' ? 'AIRSPACE CLOSED' : 'PARTIAL RESTRICTIONS'}
            {country.closed_since && ` since ${country.closed_since}`}
          </div>
        )}
        <Link href={`/countries/${country.iso}`} className="text-xs text-sky-600 font-semibold hover:underline">View details →</Link>
      </div>
    </div>
  )
}
