export default function InviteStaffMockup() {
  const managers = [
    { name: 'David Clarke', role: 'Admin', confirmed: true },
    { name: 'Paul Robson', role: 'Team Manager', confirmed: true },
    { name: 'Sarah Mitchell', role: 'Team Manager', confirmed: false },
  ]
  return (
    <div className="relative">
      <div className="relative bg-surface rounded-2xl shadow-pop border border-line overflow-hidden">
        {/* Top bar */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-line">
          <div>
            <p className="text-sm font-semibold text-text">Team Managers</p>
            <p className="text-xs text-muted">Ashgrove Golf Club · 3 members</p>
          </div>
          <button className="flex items-center gap-1.5 text-xs bg-ink text-on-ink px-3 py-1.5 rounded-lg font-semibold">
            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" />
            </svg>
            Invite manager
          </button>
        </div>
        {/* Manager rows */}
        <div className="divide-y divide-line">
          {managers.map((m) => (
            <div key={m.name} className="flex items-center gap-3 px-5 py-3">
              <div className="w-8 h-8 rounded-full bg-warm border border-line flex items-center justify-center text-xs font-semibold text-ink flex-shrink-0">
                {m.name.charAt(0)}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-semibold text-text truncate">{m.name}</p>
                <p className="text-xs text-muted">{m.role}</p>
              </div>
              {m.confirmed ? (
                <span className="text-xs bg-warm text-ink border border-line px-2 py-0.5 rounded-full font-medium">Active</span>
              ) : (
                <span className="text-xs bg-warning-bg text-warning border border-warning-line px-2 py-0.5 rounded-full font-medium">Invite pending</span>
              )}
            </div>
          ))}
        </div>
        {/* Footer */}
        <div className="px-5 py-3 bg-warm border-t border-line">
          <p className="text-xs text-muted">Invite links sent automatically by email</p>
        </div>
      </div>
    </div>
  )
}
