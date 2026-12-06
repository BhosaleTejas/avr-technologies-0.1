import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Download, Database, Cpu, LayoutDashboard, Play, RotateCcw, Check } from 'lucide-react'
import SectionHeading from './SectionHeading'

const stages = [
  { icon: Download, title: 'Ingest', tech: 'Azure Data Factory · APIs · streams', text: 'Data arrives from apps, files and devices, often messy and inconsistent.', label: 'Raw record',
    sample: '{\n  "order_id": "A-1042",\n  "amount": "₹4,250 ",\n  "city": "kolhapur ",\n  "ts": "2026-12-05T09:14"\n}' },
  { icon: Database, title: 'Store', tech: 'Delta Lake · Azure Storage', text: 'Everything lands in a governed lakehouse with schemas, history and access control.', label: 'Stored in the lakehouse',
    sample: 'table: bronze.orders\nschema: enforced\nversion: 128  (time travel on)\naccess: role-based\nrows today: 1 new' },
  { icon: Cpu, title: 'Transform & model', tech: 'Spark · SQL · Python · ML', text: 'Data is cleaned, validated and enriched, then models learn from it.', label: 'Clean, validated, enriched',
    sample: 'order_id : A-1042\namount   : 4250.00 INR\ncity     : Kolhapur\nsegment  : repeat_customer\nquality  : passed 12/12 checks' },
  { icon: LayoutDashboard, title: 'Serve & act', tech: 'Power BI · APIs · apps', text: 'Trusted numbers and predictions reach the people who make decisions.', label: 'Insight delivered',
    sample: 'Orders this week : 119\nForecast next wk : 126  (+6%)\nTop city         : Kolhapur\nAlert            : none' },
]

export default function PipelineDemo() {
  const [active, setActive] = useState(0)
  const [running, setRunning] = useState(false)

  useEffect(() => {
    if (!running) return
    if (active >= stages.length - 1) { setRunning(false); return }
    const t = setTimeout(() => setActive((a) => a + 1), 1600)
    return () => clearTimeout(t)
  }, [running, active])

  const run = () => { setActive(0); setRunning(true) }
  const s = stages[active]

  return (
    <section className="section">
      <div className="container-x">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading title="See how data becomes decisions" text="An illustrative walk-through of a modern data platform. Press run, or click any stage." />
          <button onClick={run} className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-brand to-[#1747A8] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-brand/25 hover:brightness-110">
            {running ? <RotateCcw size={16} /> : <Play size={16} />} {running ? 'Restart' : 'Run the pipeline'}
          </button>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-4">
          {stages.map((st, i) => {
            const Icon = st.icon
            return (
              <button key={st.title} onClick={() => { setRunning(false); setActive(i) }} aria-pressed={i === active}
                className={`rounded-xl border p-5 text-left transition ${i === active ? 'border-brand bg-white shadow-xl shadow-brand/10' : 'border-line bg-white/60 hover:border-brand'}`}>
                <div className="flex items-center justify-between">
                  <span className={`flex h-10 w-10 items-center justify-center rounded-lg ${i <= active ? 'bg-gradient-to-br from-brand to-sky text-white' : 'bg-sand text-slate'}`}><Icon size={20} /></span>
                  {i < active && <Check size={18} className="text-brand" />}
                </div>
                <p className="mt-4 font-serif text-lg text-ink">{st.title}</p>
                <p className="mt-1 text-xs">{st.tech}</p>
              </button>
            )
          })}
        </div>
        <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-line">
          <motion.div className="h-full rounded-full bg-gradient-to-r from-brand to-sky" animate={{ width: `${((active + 1) / stages.length) * 100}%` }} transition={{ duration: 0.6 }} />
        </div>

        <div className="mt-8 grid gap-6 rounded-2xl bg-deep p-6 sm:p-8 md:grid-cols-[1fr_1.2fr]">
          <div>
            <p className="font-serif text-2xl text-white">{s.title}</p>
            <p className="mt-3 leading-relaxed text-white/70">{s.text}</p>
            <p className="mt-4 text-xs text-white/50">Illustrative example, not client data.</p>
          </div>
          <AnimatePresence mode="wait">
            <motion.div key={active} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>
              <p className="mb-2 text-xs text-sky">{s.label}</p>
              <pre className="overflow-x-auto rounded-xl bg-black/30 p-5 font-mono text-sm leading-relaxed text-sky/90">{s.sample}</pre>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
