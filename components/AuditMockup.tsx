export default function AuditMockup() {
  const events = [
    { time: '09:14', action: 'Consent submitted', user: 'Parent · Sarah Thompson', color: 'bg-ink' },
    { time: '09:15', action: 'Medical alert flagged', user: 'System · auto-detected', color: 'bg-warning' },
    { time: '10:02', action: 'Form viewed by staff', user: 'Coach · D. Hargreaves', color: 'bg-muted' },
    { time: '11:30', action: 'Reminder sent', user: 'System · 4 pending', color: 'bg-subtle' },
    { time: '14:22', action: 'Consent submitted', user: 'Parent · James Okafor', color: 'bg-ink' },
  ]

  return (
    <div className="relative">
      <div className="relative card shadow-raise overflow-hidden w-full max-w-sm mx-auto md:mx-0">
        {/* Header */}
        <div className="px-5 py-4 border-b border-line flex items-center justify-between gap-3">
          <div className="min-w-0">
            <h3 className="text-sm font-semibold text-text">Audit trail</h3>
            <p className="text-xs text-muted">Ashgrove Golf Club · Today</p>
          </div>
          <button className="text-xs text-ink font-medium bg-surface border border-line-strong px-2.5 py-1 rounded-lg flex-shrink-0">
            Export CSV
          </button>
        </div>

        {/* Timeline */}
        <div className="p-4 space-y-3">
          {events.map((e, i) => (
            <div key={i} className="flex gap-3 items-start">
              <div className="flex flex-col items-center gap-1">
                <div className={`w-2.5 h-2.5 rounded-full flex-shrink-0 mt-0.5 ${e.color}`} />
                {i < events.length - 1 && <div className="w-px h-4 bg-line" />}
              </div>
              <div className="flex-1 min-w-0 -mt-0.5">
                <div className="flex items-baseline justify-between gap-2">
                  <p className="text-xs font-semibold text-text">{e.action}</p>
                  <span className="text-xs text-subtle flex-shrink-0 font-mono">{e.time}</span>
                </div>
                <p className="text-xs text-muted">{e.user}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="px-5 py-3 bg-warm border-t border-line flex items-center gap-2">
          <svg className="w-3.5 h-3.5 text-ink flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
          </svg>
          <span className="text-xs text-muted">47 events logged · ICO-ready export available</span>
        </div>
      </div>
    </div>
  )
}
