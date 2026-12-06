import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Plus } from 'lucide-react'

const faqs = [
  ['How does an engagement start?', 'With a short discovery conversation. We learn your goals, data and constraints, then propose a clear scope and plan.'],
  ['Do you work with existing platforms?', 'Yes. We regularly extend and modernise existing Azure, Databricks and SQL environments rather than replacing them unnecessarily.'],
  ['Can you support a project after launch?', 'Yes. The Evolve stage covers monitoring, improvement and knowledge transfer to your team.'],
  ['Do you collaborate on research?', 'We welcome research partnerships with organisations, universities and practitioners. Contact us to discuss.'],
]

export default function FAQ() {
  const [open, setOpen] = useState(0)
  return (
    <div className="divide-y divide-line border-y border-line">
      {faqs.map(([q, a], i) => (
        <div key={q}>
          <button onClick={() => setOpen(open === i ? -1 : i)} aria-expanded={open === i} className="flex w-full items-center justify-between gap-4 py-5 text-left font-serif text-xl text-ink">
            {q}<Plus size={20} className={`flex-none text-brand transition-transform ${open === i ? 'rotate-45' : ''}`} />
          </button>
          <AnimatePresence initial={false}>
            {open === i && (
              <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                <p className="max-w-2xl pb-5 leading-relaxed">{a}</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ))}
    </div>
  )
}
