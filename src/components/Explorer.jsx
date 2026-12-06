import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Check } from 'lucide-react'
import { services } from '../data'

export default function Explorer() {
  const [i, setI] = useState(0)
  const s = services[i], Icon = s.icon
  return (
    <div className="grid gap-6 lg:grid-cols-[300px_1fr]">
      <div role="tablist" aria-label="Services" className="flex gap-2 overflow-x-auto lg:flex-col">
        {services.map((x, k) => (
          <button key={x.title} role="tab" aria-selected={k === i} onClick={() => setI(k)}
            className={`whitespace-nowrap rounded-xl border px-5 py-4 text-left font-serif text-lg transition-colors ${k === i ? 'border-brand bg-white text-ink' : 'border-line text-slate hover:border-brand'}`}>
            {x.title}
          </button>
        ))}
      </div>
      <div className="rounded-2xl border border-line bg-white p-6 sm:p-8">
        <AnimatePresence mode="wait">
          <motion.div key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.25 }} className="grid items-center gap-8 md:grid-cols-2">
            <div>
              <span className="chip"><Icon size={22} strokeWidth={1.75} /></span>
              <h3 className="mt-5 text-3xl">{s.title}</h3>
              <p className="mt-3 text-lg leading-relaxed">{s.text}</p>
              <ul className="mt-6 grid gap-3">
                {s.points.map((p) => <li key={p} className="flex items-start gap-3"><Check size={18} className="mt-1 flex-none text-brand" />{p}</li>)}
              </ul>
            </div>
            <img src={s.image} alt={`${s.title} illustration`} className="aspect-[8/5] w-full rounded-xl border border-line object-cover md:order-last" />
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}
