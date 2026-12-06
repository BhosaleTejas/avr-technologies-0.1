import { techGroups } from '../data'

export default function Marquee() {
  const items = techGroups.flatMap((g) => g.items)
  return (
    <div className="overflow-hidden border-y border-line bg-white py-5" aria-label="Technologies">
      <div className="marquee flex w-max gap-12 pr-12 font-serif text-xl text-ink/70">
        {[...items, ...items].map((t, k) => <span key={k} className="whitespace-nowrap">{t}</span>)}
      </div>
    </div>
  )
}
