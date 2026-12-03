const stats = [
  {
    value: '39',
    label: 'County unions in England',
    sub: 'plus 1,900+ affiliated golf clubs',
  },
  {
    value: '£17.5m',
    label: 'Maximum GDPR fine',
    sub: 'up to £17.5 million or 4% of annual global turnover, whichever is higher',
  },
  {
    value: '1',
    label: 'Month to respond',
    sub: 'to any subject access request',
  },
]

export default function Stats() {
  return (
    <section className="bg-warm border-y border-line">
      <div className="container-cc">
        <div className="grid grid-cols-1 md:grid-cols-3">
          {stats.map((s, i) => (
            <div key={s.label} className={`py-8 md:py-10 md:px-8 md:first:pl-0 md:last:pr-0 min-w-0 ${i < stats.length - 1 ? 'md:border-r border-line' : ''} ${i > 0 ? 'border-t border-line md:border-t-0' : ''}`}>
              <div className="font-display tabular-nums text-4xl md:text-5xl font-semibold text-ink mb-2 tracking-tight leading-none">
                {s.value}
              </div>
              <div className="text-sm font-semibold text-text mb-1">{s.label}</div>
              <div className="text-sm text-muted leading-relaxed">{s.sub}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
