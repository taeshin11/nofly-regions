import fs from 'fs'
import path from 'path'
import { notFound } from 'next/navigation'
import NoticeCard from '@/components/NoticeCard'

export async function generateStaticParams() {
  const airspace = JSON.parse(fs.readFileSync(path.join(process.cwd(), 'public/data/airspace.json'), 'utf8'))
  return airspace.map((a: any) => ({ iso: a.iso }))
}

const riskColors: Record<string, string> = {
  'closed': 'bg-red-700 text-white',
  'high-risk': 'bg-orange-700 text-white',
  'elevated': 'bg-yellow-700 text-black',
  'open': 'bg-green-700 text-white',
}

export default async function CountryDetailPage({ params }: { params: Promise<{ iso: string }> }) {
  const { iso } = await params
  const airspace = JSON.parse(fs.readFileSync(path.join(process.cwd(), 'public/data/airspace.json'), 'utf8'))
  const notices = JSON.parse(fs.readFileSync(path.join(process.cwd(), 'public/data/notices.json'), 'utf8'))
  const country = airspace.find((a: any) => a.iso === iso)
  if (!country) notFound()
  const countryNotices = notices.filter((n: any) => n.country === country.name || n.country === country.slug)

  return (
    <div className="space-y-6 max-w-3xl">
      <div className="flex flex-wrap items-center gap-3">
        <span className="text-4xl">{country.flag}</span>
        <h1 className="text-3xl font-bold text-white">{country.name}</h1>
        <span className={`text-sm px-3 py-1 rounded-full font-bold uppercase ${riskColors[country.risk_level]}`}>
          {country.risk_level}
        </span>
      </div>

      <p className="text-gray-300 leading-relaxed">{country.description}</p>

      <div className="bg-gray-900 rounded-lg p-5 space-y-3">
        <h2 className="text-lg font-semibold text-white">Details</h2>
        <dl className="space-y-2 text-sm">
          <div className="flex gap-2">
            <dt className="text-gray-400 w-32 flex-shrink-0">Conflict:</dt>
            <dd className="text-white">{country.conflict_link}</dd>
          </div>
          <div className="flex gap-2">
            <dt className="text-gray-400 w-32 flex-shrink-0">Status:</dt>
            <dd className="text-white capitalize">{country.closure_status}</dd>
          </div>
          {country.closed_since && (
            <div className="flex gap-2">
              <dt className="text-gray-400 w-32 flex-shrink-0">Closed since:</dt>
              <dd className="text-white">{country.closed_since}</dd>
            </div>
          )}
          <div className="flex gap-2">
            <dt className="text-gray-400 w-32 flex-shrink-0">Authority:</dt>
            <dd className="text-white">{country.official_source}</dd>
          </div>
        </dl>
      </div>

      <div className="bg-gray-900 rounded-lg p-5">
        <h2 className="text-lg font-semibold text-white mb-3">Affected Airlines</h2>
        <ul className="space-y-1">
          {country.affected_airlines.map((a: string, i: number) => (
            <li key={i} className="text-sm text-gray-300">• {a}</li>
          ))}
        </ul>
      </div>

      <div className="bg-gray-900 rounded-lg p-4">
        <a href={country.source_url} target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:underline text-sm">
          Official {country.official_source} source →
        </a>
      </div>

      {countryNotices.length > 0 && (
        <div>
          <h2 className="text-xl font-bold text-white mb-3">Notices</h2>
          <div className="space-y-3">
            {countryNotices.map((n: any) => <NoticeCard key={n.id} notice={n} />)}
          </div>
        </div>
      )}
    </div>
  )
}
