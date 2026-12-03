// Decorative drawings. One key for now; unknown keys fall back to it.
const generic = (
  <>
    <circle cx="100" cy="100" r="62" />
    <circle cx="100" cy="100" r="26" className="paper" />
    <path d="M100 12v26M100 162v26M12 100h26M162 100h26" />
  </>
)

const ART: Record<string, React.ReactNode> = { generic }

export function Artwork({ art }: { art: string }) {
  const key = Object.hasOwn(ART, art) ? art : 'generic'
  return (
    <svg className="art" data-art={key} viewBox="0 0 200 200" aria-hidden="true">
      {ART[key]}
    </svg>
  )
}
