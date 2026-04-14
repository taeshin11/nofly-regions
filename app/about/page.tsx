export const metadata = {
  title: 'About — NoFly Regions',
  description: 'About NoFly Regions — aviation risk and airspace closure tracker.',
}

export default function AboutPage() {
  return (
    <div className="space-y-6 max-w-3xl">
      <h1 className="text-3xl font-bold text-white">About NoFly Regions</h1>
      <div className="prose prose-invert max-w-none space-y-4">
        <p className="text-gray-300">
          NoFly Regions is an aviation risk tracker that monitors airspace closures, restrictions, and advisories
          caused by armed conflict, political crises, and security situations worldwide.
        </p>

        <div className="bg-gray-900 rounded-lg p-5">
          <h2 className="text-lg font-semibold text-white mb-3">Risk Level Definitions</h2>
          <dl className="space-y-3 text-sm">
            <div className="flex gap-3">
              <dt className="bg-red-700 text-white px-2 py-0.5 rounded text-xs font-bold uppercase flex-shrink-0">closed</dt>
              <dd className="text-gray-300">Airspace formally closed by NOTAM or government order. No commercial flights permitted or operating.</dd>
            </div>
            <div className="flex gap-3">
              <dt className="bg-orange-700 text-white px-2 py-0.5 rounded text-xs font-bold uppercase flex-shrink-0">high-risk</dt>
              <dd className="text-gray-300">Active advisories from ICAO, EASA, or FAA. Many airlines have suspended operations voluntarily. Significant risk of incidents.</dd>
            </div>
            <div className="flex gap-3">
              <dt className="bg-yellow-700 text-black px-2 py-0.5 rounded text-xs font-bold uppercase flex-shrink-0">elevated</dt>
              <dd className="text-gray-300">Operational but with formal advisories. Airlines should review routing. Enhanced risk awareness required.</dd>
            </div>
            <div className="flex gap-3">
              <dt className="bg-green-700 text-white px-2 py-0.5 rounded text-xs font-bold uppercase flex-shrink-0">open</dt>
              <dd className="text-gray-300">Normal operations. No active conflict-related restrictions.</dd>
            </div>
          </dl>
        </div>

        <div className="bg-red-950/30 border border-red-800 rounded-lg p-4">
          <h2 className="text-red-300 font-semibold mb-2">Disclaimer</h2>
          <p className="text-red-200 text-sm">
            This site provides general information only. It is NOT a substitute for official NOTAMs, SIGMET, AIRMET,
            or regulatory notices. Aviation operators must always consult official sources before flight planning.
            NoFly Regions bears no responsibility for flight safety decisions made based on this site.
          </p>
        </div>

        <div className="bg-gray-900 rounded-lg p-5">
          <h2 className="text-lg font-semibold text-white mb-3">Official Sources</h2>
          <ul className="space-y-2 text-sm">
            {[
              { name: 'ICAO Safety', url: 'https://www.icao.int/safety/pages/default.aspx' },
              { name: 'EASA Safety Publications', url: 'https://www.easa.europa.eu/en/domains/air-operations/safety-publications' },
              { name: 'FAA NOTAMs', url: 'https://www.faa.gov/air_traffic/publications/notices/' },
              { name: 'UK CAA NOTAM', url: 'https://nats.aero/atc/notam/' },
            ].map(s => (
              <li key={s.name}>
                <a href={s.url} target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:underline">{s.name}</a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}
