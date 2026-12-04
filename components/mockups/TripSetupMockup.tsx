export default function TripSetupMockup() {
  const juniors = [
    { name: 'Archie Thompson', consent: 'confirmed' },
    { name: 'Ella Marsden', consent: 'confirmed' },
    { name: 'James Okafor', consent: 'not-sent' },
    { name: 'Sophie Briggs', consent: 'confirmed' },
    { name: 'Luca Harrington', consent: 'not-sent' },
  ]
  return (
    <div className="relative">
      <div className="relative bg-surface rounded-2xl shadow-pop border border-line overflow-hidden">
        {/* Header */}
        <div className="px-5 py-4 border-b border-line bg-warm">
          <div className="flex items-center gap-2 mb-1">
            <svg className="w-4 h-4 text-ink flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            <p className="text-sm font-semibold text-text">Westshire Junior Open 2026</p>
          </div>
          <div className="flex flex-wrap gap-3 text-xs text-muted">
            <span className="flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-ink inline-block" />14–15 June</span>
            <span className="flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-muted inline-block" />Rockcliffe Hall</span>
            <span className="flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-subtle inline-block" />Overnight trip</span>
          </div>
        </div>
        {/* Assign section */}
        <div className="px-5 py-3 border-b border-line">
          <p className="text-xs font-semibold text-body mb-2">Consent status of golfers from the register</p>
          <div className="space-y-2">
            {juniors.map((j) => (
              <div key={j.name} className="flex items-center justify-between">
                <span className="text-xs text-body">{j.name}</span>
                {j.consent === 'confirmed' ? (
                  <span className="text-xs bg-warm text-ink border border-line px-2 py-0.5 rounded-full font-semibold">✓ Consented</span>
                ) : (
                  <span className="text-xs bg-surface text-muted border border-line-strong px-2 py-0.5 rounded-full font-medium">Not yet</span>
                )}
              </div>
            ))}
          </div>
        </div>
        {/* CTA */}
        <div className="px-5 py-3 flex items-center gap-2">
          <button className="flex-1 text-xs bg-ink text-on-ink py-2 rounded-lg font-semibold">
            Add golfers from register →
          </button>
          <span className="text-xs text-muted">5 added</span>
        </div>
      </div>
    </div>
  )
}
