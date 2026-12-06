import { useState } from 'react'

// Photo: public/images/founder.jpg
export default function FounderPhoto() {
  const [failed, setFailed] = useState(false)
  return (
    <figure className="relative w-56 flex-none sm:w-64">
      <div aria-hidden className="absolute -inset-3 rounded-3xl bg-gradient-to-br from-brand/30 to-sky/20 blur-xl" />
      {failed ? (
        <div className="relative flex aspect-[4/5] w-full items-center justify-center rounded-2xl bg-sand font-serif text-5xl text-brand">AVR</div>
      ) : (
        <img src="/images/founder.jpg" alt="Founder of AVR Technologies" onError={() => setFailed(true)}
          className="relative aspect-[4/5] w-full rounded-2xl object-cover object-top shadow-xl ring-4 ring-white" />
      )}
      <figcaption className="absolute inset-x-3 -bottom-4 rounded-xl border border-line bg-white/95 px-4 py-3 shadow-lg backdrop-blur">
        <p className="font-serif text-lg leading-tight text-ink">Founder &amp; Director</p>
        <p className="text-xs">Amruta Vision &amp; Research Technologies</p>
      </figcaption>
    </figure>
  )
}
