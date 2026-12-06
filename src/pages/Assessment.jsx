import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { CheckCircle2 } from 'lucide-react'
import PageHeader from '../components/PageHeader'
import Button from '../components/Button'
import useTitle from '../useTitle'
import { assessment } from '../data'
import { submitForm } from '../lib/submitForm'

const levels = [
  { min: 0, name: 'Foundational', text: 'Your data work is mostly manual. The biggest wins come from centralising data and automating basic reporting.' },
  { min: 35, name: 'Developing', text: 'You have good foundations. Focus on data quality, governance and moving from static reports to trusted dashboards.' },
  { min: 65, name: 'Advanced', text: 'You are well placed. The next step is scaling reliably and applying AI where it clearly adds value.' },
]

export default function Assessment() {
  useTitle('Data maturity assessment')
  const [ans, setAns] = useState([])
  const [form, setForm] = useState({ name: '', email: '' })
  const [state, setState] = useState('idle')
  const n = assessment.length
  const done = ans.length === n
  const pct = Math.round((ans.reduce((a, b) => a + b, 0) / (3 * n)) * 100)
  const level = [...levels].reverse().find((l) => pct >= l.min)
  const focus = assessment.map((q, i) => ({ cat: q.cat, v: ans[i] ?? 0 })).sort((a, b) => a.v - b.v).slice(0, 2).map((x) => x.cat)

  const send = async (e) => {
    e.preventDefault()
    setState('sending')
    const answers = assessment.map((q, i) => ({
      category: q.cat,
      question: q.q,
      answer: q.options[ans[i]] ?? '',
      value: ans[i] ?? 0,
    }))
    const ok = await submitForm('assessment', {
      ...form,
      score: `${pct}%`,
      scoreValue: pct,
      level: level.name,
      focus: focus.join(', '),
      focusAreas: focus,
      answers,
    })
    setState(ok ? 'ok' : 'err')
  }

  return (
    <>
      <PageHeader title="Data maturity assessment" text="Eight quick questions. Get a score and the areas to focus on first. Free, and it takes about two minutes." />
      <section className="section">
        <div className="container-x max-w-3xl">
          {!done ? (
            <div>
              <div className="flex items-center justify-between text-sm"><span>Question {ans.length + 1} of {n}</span><span>{assessment[ans.length].cat}</span></div>
              <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-line"><motion.div className="h-full rounded-full bg-gradient-to-r from-brand to-sky" animate={{ width: `${(ans.length / n) * 100}%` }} /></div>
              <AnimatePresence mode="wait">
                <motion.div key={ans.length} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.25 }}>
                  <h2 className="mt-8 text-2xl sm:text-3xl">{assessment[ans.length].q}</h2>
                  <div className="mt-6 grid gap-3">
                    {assessment[ans.length].options.map((o, v) => (
                      <button key={o} onClick={() => setAns([...ans, v])} className="rounded-xl border border-line bg-white px-5 py-4 text-left text-ink transition hover:border-brand hover:shadow-lg hover:shadow-brand/10">{o}</button>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
              {ans.length > 0 && <button onClick={() => setAns(ans.slice(0, -1))} className="mt-6 text-sm font-semibold text-brand">Back</button>}
            </div>
          ) : (
            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
              <div className="rounded-2xl bg-deep p-8 text-white sm:p-10">
                <p className="text-sm text-sky">Your data maturity</p>
                <p className="mt-2 font-serif text-6xl">{pct}%</p>
                <p className="mt-1 text-2xl">{level.name}</p>
                <p className="mt-4 max-w-xl text-white/70">{level.text}</p>
              </div>
              <div className="mt-8 space-y-4">
                {assessment.map((q, i) => (
                  <div key={q.cat}>
                    <div className="flex justify-between text-sm"><span className="text-ink">{q.cat}</span><span>{Math.round((ans[i] / 3) * 100)}%</span></div>
                    <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-line"><div className="h-full rounded-full bg-gradient-to-r from-brand to-sky" style={{ width: `${(ans[i] / 3) * 100}%` }} /></div>
                  </div>
                ))}
              </div>
              <p className="mt-8 leading-relaxed"><span className="font-semibold text-ink">Focus first on:</span> {focus.join(' and ')}.</p>

              <div className="mt-10 rounded-2xl border border-line bg-white p-6 sm:p-8">
                {state === 'ok' ? (
                  <div className="flex items-start gap-3"><CheckCircle2 className="flex-none text-brand" /><p>Thank you. We’ll send you a short summary and practical next steps.</p></div>
                ) : (
                  <form onSubmit={send} className="grid gap-4">
                    <h3 className="text-xl">Want a short written summary and next steps?</h3>
                    <input required placeholder="Your name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="rounded-lg border border-line px-4 py-3 text-ink focus:border-brand focus:outline-none" />
                    <input required type="email" placeholder="Work email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="rounded-lg border border-line px-4 py-3 text-ink focus:border-brand focus:outline-none" />
                    {state === 'err' && <p role="alert" className="text-sm text-red-600">Could not send. Please try again or email us directly.</p>}
                    <Button type="submit" disabled={state === 'sending'} className="justify-self-start disabled:opacity-60">{state === 'sending' ? 'Sending…' : 'Send me the summary'}</Button>
                  </form>
                )}
              </div>
              <button onClick={() => { setAns([]); setState('idle') }} className="mt-6 text-sm font-semibold text-brand">Retake the assessment</button>
            </motion.div>
          )}
        </div>
      </section>
    </>
  )
}
