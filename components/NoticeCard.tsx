interface Notice {
  id: number; date: string; country: string; type: 'closure' | 'restriction' | 'advisory'
  summary: string; authority: string; source_url: string
}

const typeColors: Record<string, string> = {
  closure: 'bg-red-500/10 text-red-600 ring-1 ring-inset ring-red-500/20',
  restriction: 'bg-orange-500/10 text-orange-600 ring-1 ring-inset ring-orange-500/20',
  advisory: 'bg-yellow-500/10 text-yellow-700 ring-1 ring-inset ring-yellow-500/20',
}

const authColors: Record<string, string> = {
  ICAO: 'bg-sky-500/10 text-sky-700 ring-1 ring-inset ring-sky-500/20',
  EASA: 'bg-indigo-500/10 text-indigo-700 ring-1 ring-inset ring-indigo-500/20',
  FAA: 'bg-violet-500/10 text-violet-700 ring-1 ring-inset ring-violet-500/20',
}

export default function NoticeCard({ notice }: { notice: Notice }) {
  return (
    <div className="bg-white rounded-xl border border-slate-100 shadow-sm p-4 hover:shadow-md transition-shadow">
      <div className="flex flex-wrap items-center gap-2 mb-2">
        <span className="text-xs text-slate-400 font-mono">{notice.date}</span>
        <span className="text-sm font-bold text-slate-900">{notice.country}</span>
        <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${typeColors[notice.type] || 'bg-slate-100 text-slate-600'}`}>{notice.type}</span>
        <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${authColors[notice.authority] || 'bg-slate-100 text-slate-600'}`}>{notice.authority}</span>
      </div>
      <p className="text-sm text-slate-600 mb-3">{notice.summary}</p>
      <a href={notice.source_url} target="_blank" rel="noopener noreferrer" className="text-xs text-sky-600 font-semibold hover:underline">
        Official source →
      </a>
    </div>
  )
}
