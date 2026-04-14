import fs from 'fs'
import path from 'path'
import AirspaceCard from '@/components/AirspaceCard'
import { setRequestLocale } from 'next-intl/server'

export const metadata = {
  title: 'All Countries — NoFly Regions',
  description: 'All tracked countries with airspace risk levels.',
}

export default async function CountriesPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  setRequestLocale(locale)

  const airspace = JSON.parse(fs.readFileSync(path.join(process.cwd(), 'public/data/airspace.json'), 'utf8'))
  const order = { closed: 0, 'high-risk': 1, elevated: 2, open: 3 }
  const sorted = [...airspace].sort((a: any, b: any) => (order[a.risk_level as keyof typeof order] ?? 4) - (order[b.risk_level as keyof typeof order] ?? 4))

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">All Countries</h1>
        <p className="text-slate-500 mt-1">{sorted.length} regions tracked for aviation risk</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {sorted.map((a: any) => <AirspaceCard key={a.iso} country={a} />)}
      </div>
    </div>
  )
}
