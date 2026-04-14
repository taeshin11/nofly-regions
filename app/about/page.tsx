export const metadata = {
  title: 'About — NoFly Regions',
  description: 'About NoFly Regions — aviation risk and airspace closure tracker.',
}

export default function AboutPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-8 space-y-6">
      <h1 className="text-3xl font-bold text-slate-900">About NoFly Regions</h1>
      <div className="space-y-4">
        <p className="text-slate-600 leading-relaxed">
          NoFly Regions is an aviation risk tracker that monitors airspace closures, restrictions, and advisories
          caused by armed conflict, political crises, and security situations worldwide.
        </p>

        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
          <h2 className="text-lg font-semibold text-slate-900 mb-3">Risk Level Definitions</h2>
          <dl className="space-y-3 text-sm">
            <div className="flex gap-3">
              <dt className="bg-red-500/10 text-red-600 ring-1 ring-inset ring-red-500/20 px-2.5 py-0.5 rounded-full text-xs font-semibold uppercase flex-shrink-0">closed</dt>
              <dd className="text-slate-600">Airspace formally closed by NOTAM or government order. No commercial flights permitted or operating.</dd>
            </div>
            <div className="flex gap-3">
              <dt className="bg-orange-500/10 text-orange-600 ring-1 ring-inset ring-orange-500/20 px-2.5 py-0.5 rounded-full text-xs font-semibold uppercase flex-shrink-0">high-risk</dt>
              <dd className="text-slate-600">Active advisories from ICAO, EASA, or FAA. Many airlines have suspended operations voluntarily.</dd>
            </div>
            <div className="flex gap-3">
              <dt className="bg-yellow-500/10 text-yellow-700 ring-1 ring-inset ring-yellow-500/20 px-2.5 py-0.5 rounded-full text-xs font-semibold uppercase flex-shrink-0">elevated</dt>
              <dd className="text-slate-600">Operational but with formal advisories. Airlines should review routing. Enhanced risk awareness required.</dd>
            </div>
            <div className="flex gap-3">
              <dt className="bg-green-500/10 text-green-600 ring-1 ring-inset ring-green-500/20 px-2.5 py-0.5 rounded-full text-xs font-semibold uppercase flex-shrink-0">open</dt>
              <dd className="text-slate-600">Normal operations. No active conflict-related restrictions.</dd>
            </div>
          </dl>
        </div>

        <div className="bg-amber-50 border border-amber-200 rounded-xl p-5">
          <h2 className="text-amber-800 font-semibold mb-2">Disclaimer</h2>
          <p className="text-amber-700 text-sm">
            This site provides general information only. It is NOT a substitute for official NOTAMs, SIGMET, AIRMET,
            or regulatory notices. Aviation operators must always consult official sources before flight planning.
            NoFly Regions bears no responsibility for flight safety decisions made based on this site.
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
          <h2 className="text-lg font-semibold text-slate-900 mb-3">Official Sources</h2>
          <ul className="space-y-2 text-sm">
            {[
              { name: 'ICAO Safety', url: 'https://www.icao.int/safety/pages/default.aspx' },
              { name: 'EASA Safety Publications', url: 'https://www.easa.europa.eu/en/domains/air-operations/safety-publications' },
              { name: 'FAA NOTAMs', url: 'https://www.faa.gov/air_traffic/publications/notices/' },
              { name: 'UK CAA NOTAM', url: 'https://nats.aero/atc/notam/' },
            ].map(s => (
              <li key={s.name}>
                <a href={s.url} target="_blank" rel="noopener noreferrer" className="text-sky-600 hover:underline font-medium">{s.name}</a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}
