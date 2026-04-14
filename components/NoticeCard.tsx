interface Notice {
  id: number; date: string; country: string; type: 'closure' | 'restriction' | 'advisory'
  summary: string; authority: string; source_url: string
}

const typeColors = {
  closure: 'bg-red-900 text-red-200',
  restriction: 'bg-orange-900 text-orange-200',
  advisory: 'bg-yellow-900 text-yellow-200',
}

const authColors: Record<string, string> = {
  ICAO: 'bg-blue-900 text-blue-200',
  EASA: 'bg-indigo-900 text-indigo-200',
  FAA: 'bg-purple-900 text-purple-200',
}

export default function NoticeCard({ notice }: { notice: Notice }) {
  return (
    <div className="bg-gray-900 rounded-lg p-4 border border-gray-800">
      <div className="flex flex-wrap items-center gap-2 mb-2">
        <span className="text-xs text-gray-500">{notice.date}</span>
        <span className="text-sm font-bold text-white">{notice.country}</span>
        <span className={`text-xs px-2 py-0.5 rounded-full ${typeColors[notice.type]}`}>{notice.type}</span>
        <span className={`text-xs px-2 py-0.5 rounded-full ${authColors[notice.authority] || 'bg-gray-700 text-gray-300'}`}>{notice.authority}</span>
      </div>
      <p className="text-sm text-gray-300 mb-2">{notice.summary}</p>
      <a href={notice.source_url} target="_blank" rel="noopener noreferrer" className="text-xs text-blue-400 hover:underline">
        Official source →
      </a>
    </div>
  )
}
