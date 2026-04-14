import fs from 'fs'
import path from 'path'
import AirspaceCard from '@/components/AirspaceCard'
import { setRequestLocale } from 'next-intl/server'

export const metadata = {
  title: 'Active Closures & High-Risk Airspaces — NoFly Regions',
  description: 'Only closed and high-risk airspaces. Ukraine, Russia, Belarus, Sudan, Yemen, Libya, Syria, and more.',
}

export default async function ClosuresPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  setRequestLocale(locale)

  const airspace = JSON.parse(fs.readFileSync(path.join(process.cwd(), 'public/data/airspace.json'), 'utf8'))
  const closed = airspace.filter((a: any) => ['closed', 'high-risk'].includes(a.risk_level))
  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">Active Closures &amp; High-Risk Airspaces</h1>
        <p className="text-slate-500 mt-1">{closed.length} zones classified as closed or high-risk. Updated 2026-04-14.</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {closed.map((a: any) => <AirspaceCard key={a.iso} country={a} />)}
      </div>
    </div>
  )
}
