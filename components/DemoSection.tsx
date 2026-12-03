import { Brand } from "./Brand";

export default function DemoSection() {
  return (
    <section className="section">
      <div className="container-cc">

        <div className="text-center mb-12 md:mb-14">
          <div className="eyebrow mb-5">
            <span className="w-1.5 h-1.5 rounded-full bg-ink animate-pulse inline-block" />
            Interactive demo
          </div>
          <h2 className="heading-lg mb-5">
            See it in action —{" "}
            <span className="text-muted">
              try it yourself
            </span>
          </h2>
          <p className="lede max-w-2xl mx-auto">
            Walk through the full consent workflow in our interactive demo. No sign-up needed — fictional data, real experience.
          </p>
        </div>

        {/* Demo preview card */}
        <div className="relative max-w-4xl mx-auto">

          {/* Browser chrome */}
          <div className="rounded-2xl overflow-hidden shadow-pop border border-line bg-surface">

            {/* Browser toolbar */}
            <div className="flex items-center gap-2 px-4 py-3 border-b border-line bg-warm">
              <div className="flex items-center gap-1.5 flex-shrink-0">
                <div className="w-3 h-3 rounded-full bg-line-strong" />
                <div className="w-3 h-3 rounded-full bg-line-strong" />
                <div className="w-3 h-3 rounded-full bg-line-strong" />
              </div>
              <div className="flex-1 min-w-0 mx-1 sm:mx-3">
                <div className="bg-surface border border-line rounded-lg px-3 py-1.5 text-xs text-muted font-mono truncate">
                  countyconsent.co.uk/demo
                </div>
              </div>
            </div>

            {/* Demo banner inside */}
            <div className="text-center py-1.5 px-3 text-xs font-semibold bg-ink text-on-ink">
              This is a demo — no real data is stored
            </div>

            {/* App nav preview */}
            <div className="h-14 flex items-center justify-between gap-3 px-4 sm:px-6 bg-surface border-b border-line">
              <Brand size={28} textClassName="text-sm" />
              <div className="flex items-center gap-2 min-w-0">
                <span className="text-muted text-xs hidden sm:block truncate">Westshire County Golf Union</span>
                <div className="w-7 h-7 rounded-full flex items-center justify-center text-[11px] font-bold bg-ink text-on-ink flex-shrink-0">WC</div>
              </div>
            </div>

            {/* Dashboard preview */}
            <div className="p-4 sm:p-6 bg-warm">
              {/* Stats row */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-4">
                {[
                  { label: "Contacts Confirmed", value: "5", color: "text-ink" },
                  { label: "Total Golfers", value: "6", color: "text-ink" },
                  { label: "Consents Received", value: "4", color: "text-ink" },
                  { label: "Medical Alerts", value: "1", color: "text-danger" },
                ].map(({ label, value, color }) => (
                  <div key={label} className="card p-3">
                    <div className={`font-display tabular-nums text-xl font-semibold ${color}`}>{value}</div>
                    <div className="text-muted text-[10px] font-semibold uppercase tracking-wide mt-0.5 leading-tight">{label}</div>
                  </div>
                ))}
              </div>
              {/* Register summary preview */}
              <div className="card p-4 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full border-2 border-ink flex items-center justify-center text-[10px] font-bold text-ink flex-shrink-0">67%</div>
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-semibold text-text text-sm">Junior Register</span>
                    <span className="text-[10px] font-bold text-danger bg-danger-bg border border-danger-line px-1.5 py-0.5 rounded-full">1 MED</span>
                  </div>
                  <span className="text-muted text-xs">6 golfers · 5 contacts confirmed</span>
                </div>
                <div className="hidden sm:flex items-center gap-1.5 text-xs">
                  <span className="bg-warm text-ink border border-line font-semibold px-2 py-1 rounded-lg">4 received</span>
                  <span className="bg-warning-bg text-warning border border-warning-line font-semibold px-2 py-1 rounded-lg">2 pending</span>
                </div>
              </div>
              <div className="mt-3 text-center">
                <span className="text-xs text-subtle italic">Click through 7 screens of the real workflow →</span>
              </div>
            </div>

            {/* CTA */}
            <div className="flex flex-col items-center gap-4 px-4 py-6 sm:py-8 bg-surface border-t border-line text-center">
              <p className="text-muted font-medium text-sm">
                Interactive · 7 screens · No sign-up required
              </p>
              <a href="/demo"
                className="btn btn-primary btn-lg w-full sm:w-auto">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                Try it yourself — free, instant
              </a>
            </div>
          </div>
        </div>

        {/* Feature bullets below */}
        <div className="flex flex-wrap justify-center gap-x-6 gap-y-3 mt-12">
          {[
            "Build your golfer register",
            "Confirm contact details",
            "Send consent requests",
            "Parents complete the form",
            "Everything on the golfer's record",
            "Print medical summary",
          ].map((f) => (
            <div key={f} className="flex items-center gap-2 text-sm font-medium text-body">
              <span className="w-5 h-5 rounded-full flex items-center justify-center text-[11px] font-bold bg-ink text-on-ink flex-shrink-0">✓</span>
              {f}
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
