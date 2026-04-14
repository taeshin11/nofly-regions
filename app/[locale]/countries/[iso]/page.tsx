import fs from 'fs'
import path from 'path'
import { notFound } from 'next/navigation'
import NoticeCard from '@/components/NoticeCard'
import { setRequestLocale } from 'next-intl/server'
import { routing } from '@/i18n/routing'

const riskBadgeColors: Record<string, string> = {
  'closed': 'bg-red-500/10 text-red-600 ring-1 ring-inset ring-red-500/20',
  'high-risk': 'bg-orange-500/10 text-orange-600 ring-1 ring-inset ring-orange-500/20',
  'elevated': 'bg-yellow-500/10 text-yellow-700 ring-1 ring-inset ring-yellow-500/20',
  'open': 'bg-green-500/10 text-green-600 ring-1 ring-inset ring-green-500/20',
}

const riskTopColor: Record<string, string> = {
  'closed': 'bg-red-500',
  'high-risk': 'bg-orange-500',
  'elevated': 'bg-yellow-400',
  'open': 'bg-green-400',
}

export async function generateStaticParams() {
  const airspace = JSON.parse(fs.readFileSync(path.join(process.cwd(), 'public/data/airspace.json'), 'utf8'))
  const isos = airspace.map((a: any) => a.iso)
  return routing.locales.flatMap(locale => isos.map((iso: string) => ({ locale, iso })))
}

export default async function CountryDetailPage({ params }: { params: Promise<{ locale: string; iso: string }> }) {
  const { locale, iso } = await params
  setRequestLocale(locale)

  const airspace = JSON.parse(fs.readFileSync(path.join(process.cwd(), 'public/data/airspace.json'), 'utf8'))
  const notices = JSON.parse(fs.readFileSync(path.join(process.cwd(), 'public/data/notices.json'), 'utf8'))
  const country = airspace.find((a: any) => a.iso === iso)
  if (!country) notFound()
  const countryNotices = notices.filter((n: any) => n.country === country.name || n.country === country.slug)

  return (
    <div className="max-w-3xl mx-auto px-4 py-8 space-y-6">
      <div className={`h-1 rounded-full ${riskTopColor[country.risk_level]}`}></div>
      <div className="flex flex-wrap items-center gap-3">
        <span className="text-4xl">{country.flag}</span>
        <h1 className="text-3xl font-bold text-slate-900">{country.name}</h1>
        <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold uppercase ${riskBadgeColors[country.risk_level]}`}>
          {country.risk_level}
        </span>
      </div>

      <p className="text-slate-600 leading-relaxed">{country.description}</p>

      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5 space-y-3">
        <h2 className="text-lg font-semibold text-slate-900">Details</h2>
        <dl className="space-y-2 text-sm">
          <div className="flex gap-2">
            <dt className="text-slate-500 w-32 flex-shrink-0">Conflict:</dt>
            <dd className="text-slate-900 font-medium">{country.conflict_link}</dd>
          </div>
          <div className="flex gap-2">
            <dt className="text-slate-500 w-32 flex-shrink-0">Status:</dt>
            <dd className="text-slate-900 font-medium capitalize">{country.closure_status}</dd>
          </div>
          {country.closed_since && (
            <div className="flex gap-2">
              <dt className="text-slate-500 w-32 flex-shrink-0">Closed since:</dt>
              <dd className="text-slate-900 font-medium">{country.closed_since}</dd>
            </div>
          )}
          <div className="flex gap-2">
            <dt className="text-slate-500 w-32 flex-shrink-0">Authority:</dt>
            <dd className="text-slate-900 font-medium">{country.official_source}</dd>
          </div>
        </dl>
      </div>

      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
        <h2 className="text-lg font-semibold text-slate-900 mb-3">Affected Airlines</h2>
        <ul className="space-y-1">
          {country.affected_airlines.map((a: string, i: number) => (
            <li key={i} className="text-sm text-slate-600 flex items-center gap-2">
              <span className="w-1 h-1 rounded-full bg-sky-400 flex-shrink-0"></span>
              {a}
            </li>
          ))}
        </ul>
      </div>

      <div className="bg-white rounded-xl border border-slate-100 p-4">
        <a href={country.source_url} target="_blank" rel="noopener noreferrer" className="text-sky-600 hover:underline text-sm font-semibold">
          Official {country.official_source} source →
        </a>
      </div>

      {countryNotices.length > 0 && (
        <div>
          <h2 className="text-xl font-bold text-slate-900 mb-3">Notices</h2>
          <div className="space-y-3">
            {countryNotices.map((n: any) => <NoticeCard key={n.id} notice={n} />)}
          </div>
        </div>
      )}
    </div>
  )
}
