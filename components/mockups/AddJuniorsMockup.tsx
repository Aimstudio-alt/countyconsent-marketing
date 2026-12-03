export default function AddJuniorsMockup() {
  const members = [
    { name: 'Archie Thompson', dob: '12 Mar 2010', status: 'active' },
    { name: 'Ella Marsden', dob: '4 Jul 2011', status: 'active' },
    { name: 'James Okafor', dob: '19 Nov 2010', status: 'active' },
    { name: 'Sophie Briggs', dob: '8 Jan 2012', status: 'active' },
  ]
  return (
    <div className="relative">
      <div className="relative bg-surface rounded-2xl shadow-pop border border-line overflow-hidden">
        {/* Top bar */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-line">
          <div>
            <p className="text-sm font-semibold text-text">Junior Members</p>
            <p className="text-xs text-muted">Ashgrove Golf Club · 4 members</p>
          </div>
          <button className="flex items-center gap-1.5 text-xs bg-ink text-on-ink px-3 py-1.5 rounded-lg font-semibold">
            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" />
            </svg>
            Add junior
          </button>
        </div>
        {/* Search */}
        <div className="px-5 py-3 border-b border-line">
          <div className="flex items-center gap-2 bg-warm rounded-lg px-3 py-2 border border-line">
            <svg className="w-3.5 h-3.5 text-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <span className="text-xs text-muted">Search members…</span>
          </div>
        </div>
        {/* Member rows */}
        <div className="divide-y divide-line">
          {members.map((m) => (
            <div key={m.name} className="flex items-center gap-3 px-5 py-3">
              <div className="w-8 h-8 rounded-full bg-warm border border-line flex items-center justify-center text-xs font-semibold text-ink flex-shrink-0">
                {m.name.charAt(0)}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-semibold text-text truncate">{m.name}</p>
                <p className="text-xs text-muted">DOB: {m.dob}</p>
              </div>
              <span className="text-xs bg-warm text-ink border border-line px-2 py-0.5 rounded-full font-medium">Active</span>
            </div>
          ))}
        </div>
        {/* Footer */}
        <div className="px-5 py-3 bg-warm border-t border-line">
          <p className="text-xs text-muted">Import from spreadsheet or add one at a time</p>
        </div>
      </div>
    </div>
  )
}
