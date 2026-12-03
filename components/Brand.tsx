// The CountyConsent word mark: "County" bold in ink, "Consent" regular in muted.
// Use this everywhere the product name is shown as a brand, so it can be
// re-skinned from app/globals.css alone.
export function Wordmark({ className = '' }: { className?: string }) {
  return (
    <span className={`font-display tracking-tight leading-none ${className}`}>
      <span className="font-bold text-ink">County</span>
      <span className="font-normal text-muted">Consent</span>
    </span>
  )
}

// Shield logo + word mark, optionally with a small tagline underneath.
export function Brand({
  size = 36,
  tagline,
  className = '',
  textClassName = 'text-base',
}: {
  size?: number
  tagline?: string
  className?: string
  textClassName?: string
}) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <img
        src="/logo.png"
        alt="CountyConsent"
        width={size}
        height={size}
        className="flex-shrink-0 rounded-[10px]"
        style={{ width: size, height: size }}
      />
      <span className="flex flex-col">
        <Wordmark className={textClassName} />
        {tagline && <span className="hidden sm:block text-xs text-muted leading-none mt-1">{tagline}</span>}
      </span>
    </span>
  )
}
