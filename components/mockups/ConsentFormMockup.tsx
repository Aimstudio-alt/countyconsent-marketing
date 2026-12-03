export default function ConsentFormMockup() {
  return (
    <div className="relative">

      {/* Phone frame */}
      <div className="relative mx-auto w-64 max-w-full bg-surface rounded-2xl shadow-pop border border-line overflow-hidden">
        {/* Phone notch bar */}
        <div className="bg-warm border-b border-line h-6 flex items-center justify-center">
          <div className="w-16 h-1.5 rounded-full bg-line-strong" />
        </div>

        {/* Content */}
        <div className="p-4 space-y-3">
          {/* Header */}
          <div className="flex items-center gap-2 pb-2 border-b border-line">
            <div className="w-6 h-6 rounded-md bg-ink flex items-center justify-center flex-shrink-0">
              <svg className="w-3 h-3 text-on-ink" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            </div>
            <div>
              <p className="text-xs font-bold text-text leading-none">Consent Form</p>
              <p className="text-xs text-muted">Ashgrove Golf Club</p>
            </div>
          </div>

          <p className="text-xs text-body leading-relaxed">
            Please complete consent for <strong className="text-text">Archie Thompson</strong>.
          </p>

          {/* Form fields */}
          {['Emergency contact', 'GP name & phone'].map((label) => (
            <div key={label}>
              <p className="text-xs text-muted mb-1">{label}</p>
              <div className="h-6 bg-surface border border-line-strong rounded-md" />
            </div>
          ))}

          {/* Medical toggle */}
          <div className="bg-warning-bg border border-warning-line rounded-xl p-2.5">
            <p className="text-xs font-semibold text-warning mb-1">Medical information</p>
            <div className="flex items-center justify-between">
              <span className="text-xs text-warning">Asthma — inhaler required</span>
              <div className="w-8 h-4 bg-warning rounded-full flex-shrink-0 flex items-center justify-end pr-0.5">
                <div className="w-3 h-3 bg-surface rounded-full shadow-sm" />
              </div>
            </div>
          </div>

          {/* Signature line */}
          <div>
            <p className="text-xs text-muted mb-1">Parent signature</p>
            <div className="h-8 bg-warm border border-dashed border-line-strong rounded-md flex items-center justify-center">
              <span className="text-xs text-subtle italic">Sign here</span>
            </div>
          </div>

          {/* CTA */}
          <button className="w-full py-2 bg-ink text-on-ink text-xs font-semibold rounded-lg">
            Submit consent ✓
          </button>

          <p className="text-center text-xs text-muted">Secured by CountyConsent</p>
        </div>
      </div>
    </div>
  )
}
