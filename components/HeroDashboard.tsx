export default function HeroDashboard() {
  const juniors = [
    { name: 'Archie Thompson', consent: 'confirmed', medical: true },
    { name: 'Ella Marsden', consent: 'confirmed', medical: false },
    { name: 'James Okafor', consent: 'pending', medical: false },
    { name: 'Sophie Briggs', consent: 'confirmed', medical: true },
    { name: 'Luca Harrington', consent: 'pending', medical: false },
  ]

  return (
    <div className="relative">
      {/* Browser chrome wrapper */}
      <div className="relative rounded-2xl shadow-pop overflow-hidden border border-line bg-surface">

        {/* Browser top bar */}
        <div className="bg-warm border-b border-line px-4 py-3 flex items-center gap-3">
          <div className="flex gap-1.5 flex-shrink-0">
            <div className="w-3 h-3 rounded-full bg-line-strong" />
            <div className="w-3 h-3 rounded-full bg-line-strong" />
            <div className="w-3 h-3 rounded-full bg-line-strong" />
          </div>
          <div className="flex-1 min-w-0 bg-surface rounded-md px-3 py-1.5 flex items-center gap-2 border border-line">
            <svg className="w-3 h-3 text-subtle flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
            </svg>
            <span className="text-xs text-muted font-mono truncate">countyconsent.uk/golfers</span>
          </div>
        </div>

        {/* App chrome — sidebar + content */}
        <div className="flex bg-surface" style={{ height: '360px' }}>

          {/* Sidebar */}
          <div className="w-12 sm:w-14 bg-warm border-r border-line flex flex-col items-center py-4 gap-4 flex-shrink-0">
            <div className="w-7 h-7 rounded-lg bg-ink flex items-center justify-center">
              <svg className="w-4 h-4 text-on-ink" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
              </svg>
            </div>
            {[
              <path key="users" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />,
              <path key="doc" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />,
              <path key="shield" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />,
            ].map((d, i) => (
              <div key={i} className={`w-7 h-7 rounded-lg flex items-center justify-center ${i === 1 ? 'bg-surface border border-line text-ink' : 'text-muted'}`}>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">{d}</svg>
              </div>
            ))}
          </div>

          {/* Main content */}
          <div className="flex-1 min-w-0 overflow-hidden flex flex-col">

            {/* Top bar */}
            <div className="flex flex-wrap items-center justify-between gap-2 px-4 sm:px-5 py-3 border-b border-line">
              <div className="min-w-0">
                <h2 className="text-sm font-semibold text-text truncate">Ashgrove Golf Club — Junior Register</h2>
                <p className="text-xs text-muted">42 golfers · updated 2 minutes ago</p>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs bg-warm text-ink border border-line px-2 py-1 rounded-full font-medium whitespace-nowrap">
                  34 consented
                </span>
                <span className="text-xs bg-warning-bg text-warning border border-warning-line px-2 py-1 rounded-full font-medium whitespace-nowrap">
                  8 pending
                </span>
              </div>
            </div>

            {/* Stats row */}
            <div className="grid grid-cols-3 gap-2 sm:gap-3 px-4 sm:px-5 py-3 border-b border-line">
              {[
                { label: 'Consent rate', value: '81%', color: 'text-ink' },
                { label: 'Medical alerts', value: '3', color: 'text-warning' },
                { label: 'Contacts confirmed', value: '38', color: 'text-ink' },
              ].map((s) => (
                <div key={s.label} className="bg-warm border border-line rounded-xl px-2.5 sm:px-3 py-2 min-w-0">
                  <div className={`font-display tabular-nums text-lg font-semibold ${s.color}`}>{s.value}</div>
                  <div className="text-xs text-muted leading-tight">{s.label}</div>
                </div>
              ))}
            </div>

            {/* Junior list */}
            <div className="flex-1 overflow-hidden px-4 sm:px-5 py-2">
              <div className="space-y-1.5">
                {juniors.map((j) => (
                  <div key={j.name} className="flex items-center justify-between gap-2 py-1.5 border-b border-line last:border-0">
                    <div className="flex items-center gap-2 sm:gap-2.5 min-w-0">
                      <div className="w-6 h-6 rounded-full bg-warm border border-line flex items-center justify-center text-xs font-semibold text-ink flex-shrink-0">
                        {j.name.charAt(0)}
                      </div>
                      <span className="text-xs font-medium text-text truncate">{j.name}</span>
                      {j.medical && (
                        <span className="text-xs bg-danger-bg text-danger border border-danger-line px-1.5 py-0.5 rounded font-medium leading-none whitespace-nowrap">
                          ⚕ Medical
                        </span>
                      )}
                    </div>
                    <span className={`text-xs px-2 py-0.5 rounded-full font-semibold whitespace-nowrap flex-shrink-0 ${
                      j.consent === 'confirmed'
                        ? 'bg-warm text-ink border border-line'
                        : 'bg-warning-bg text-warning border border-warning-line'
                    }`}>
                      {j.consent === 'confirmed' ? '✓ Consented' : '· Pending'}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom action bar */}
            <div className="px-4 sm:px-5 py-3 bg-warm border-t border-line flex items-center justify-between gap-2">
              <span className="text-xs text-muted truncate">Last updated: 2 minutes ago</span>
              <button className="text-xs bg-ink hover:bg-ink-hover text-on-ink px-3 py-1.5 rounded-lg font-medium flex-shrink-0">
                Chase pending →
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
