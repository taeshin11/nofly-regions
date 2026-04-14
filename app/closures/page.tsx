import fs from 'fs'
import path from 'path'
import AirspaceCard from '@/components/AirspaceCard'

export const metadata = {
  title: 'Active Closures & High-Risk Airspaces — NoFly Regions',
  description: 'Only closed and high-risk airspaces. Ukraine, Russia, Belarus, Sudan, Yemen, Libya, Syria, and more.',
}

export default function ClosuresPage() {
  const airspace = JSON.parse(fs.readFileSync(path.join(process.cwd(), 'public/data/airspace.json'), 'utf8'))
  const closed = airspace.filter((a: any) => ['closed', 'high-risk'].includes(a.risk_level))
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-white">Active Closures & High-Risk Airspaces</h1>
      <p className="text-gray-400">{closed.length} zones classified as closed or high-risk. Updated 2026-04-14.</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {closed.map((a: any) => <AirspaceCard key={a.iso} airspace={a} />)}
      </div>
    </div>
  )
}
