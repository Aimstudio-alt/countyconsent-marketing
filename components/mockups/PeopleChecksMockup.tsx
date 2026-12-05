// Mirrors the app's People and checks list (/dashboard/checks): its filters,
// columns and status labels. Fictional people.

type Status = 'Up to date' | 'Due within 90 days' | 'Due within 30 days' | 'Expired'

const people: { name: string; role: string; dbs: string; dbsStatus: Status; training: Status }[] = [
  { name: 'Gary Shaw', role: 'Team manager', dbs: 'Enhanced', dbsStatus: 'Expired', training: 'Up to date' },
  { name: 'David Lowe', role: 'Coach', dbs: 'Enhanced with barred list', dbsStatus: 'Due within 30 days', training: 'Up to date' },
  { name: 'Priya Nair', role: 'Volunteer', dbs: 'Enhanced', dbsStatus: 'Up to date', training: 'Due within 90 days' },
  { name: 'Helen Ward', role: 'Welfare officer', dbs: 'Enhanced with barred list', dbsStatus: 'Up to date', training: 'Up to date' },
]

const filters = ['Everyone', 'Expired', 'Due within 30 days', 'Due within 90 days']

function Badge({ status }: { status: Status }) {
  const tone =
    status === 'Expired'
      ? 'bg-danger-bg border-danger-line text-danger'
      : status === 'Up to date'
        ? 'bg-warm border-line text-muted'
        : 'bg-warning-bg border-warning-line text-warning'
  return <span className={`inline-block text-[11px] font-semibold px-2 py-0.5 rounded-full border whitespace-nowrap ${tone}`}>{status}</span>
}

export default function PeopleChecksMockup() {
  return (
    <div className="relative bg-ink rounded-2xl shadow-pop p-2">
      <div className="bg-surface rounded-xl overflow-hidden">
        <div className="bg-warm border-b border-line px-4 py-3 flex items-center justify-between gap-2">
          <span className="text-text text-xs font-semibold truncate">People and checks</span>
          <span className="text-muted text-xs flex-shrink-0">Admins only</span>
        </div>

        <div className="p-4 space-y-3">
          <div className="flex gap-1.5 overflow-hidden">
            {filters.map((f, i) => (
              <span
                key={f}
                className={`text-[11px] font-medium px-2.5 py-1 rounded-full whitespace-nowrap ${i === 0 ? 'bg-ink text-on-ink' : 'bg-warm text-muted'}`}
              >
                {f}
              </span>
            ))}
          </div>

          <div className="space-y-2">
            {people.map((p) => (
              <div key={p.name} className="rounded-xl border border-line px-3 py-2.5">
                <div className="flex items-baseline justify-between gap-2 mb-1.5">
                  <span className="text-xs font-semibold text-text truncate">{p.name}</span>
                  <span className="text-[11px] text-muted flex-shrink-0">{p.role}</span>
                </div>
                <div className="grid grid-cols-[auto_1fr] items-center gap-x-2 gap-y-1">
                  <span className="text-[11px] text-muted">DBS</span>
                  <span className="flex flex-wrap items-center gap-1.5 min-w-0">
                    <span className="text-[11px] text-body truncate">{p.dbs}</span>
                    <Badge status={p.dbsStatus} />
                  </span>
                  <span className="text-[11px] text-muted">Training</span>
                  <span><Badge status={p.training} /></span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
