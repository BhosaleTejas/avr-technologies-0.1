import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import PageHeader from '../components/PageHeader'
import CTA from '../components/CTA'
import useTitle from '../useTitle'
import { projects as fallbackProjects } from '../data'
import { supabase, isSupabaseConfigured } from '../lib/supabase'

export default function Projects() {
  useTitle('Projects')
  const [items, setItems] = useState(fallbackProjects)
  const [cat, setCat] = useState('All')

  useEffect(() => {
    if (!isSupabaseConfigured || !supabase) return
    let active = true
    supabase
      .from('projects')
      .select('title, category, status, summary, image_url, stack')
      .eq('published', true)
      .order('sort_order', { ascending: true })
      .then(({ data, error }) => {
        if (!active || error || !data?.length) return
        setItems(
          data.map((row) => ({
            title: row.title,
            category: row.category,
            status: row.status,
            text: row.summary,
            image: row.image_url || '/images/cover-data.svg',
            stack: Array.isArray(row.stack) ? row.stack : [],
          })),
        )
      })
    return () => {
      active = false
    }
  }, [])

  const cats = useMemo(() => ['All', ...new Set(items.map((p) => p.category))], [items])
  const list = items.filter((p) => cat === 'All' || p.category === cat)
  return (
    <>
      <PageHeader title="Projects" text="AVR is a new company, so instead of borrowing other people’s work, this is what we are building and researching in the open." />
      <section className="section">
        <div className="container-x">
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter projects">
            {cats.map((c) => (
              <button key={c} onClick={() => setCat(c)} aria-pressed={cat === c}
                className={`rounded-full border px-5 py-2 text-sm font-semibold transition-colors ${cat === c ? 'border-brand bg-brand text-white' : 'border-line bg-white text-ink hover:border-brand'}`}>{c}</button>
            ))}
          </div>
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {list.map((p) => (
                <motion.article key={p.title} layout initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.96 }} className="card flex flex-col">
                  <img src={p.image} alt="" className="mb-5 aspect-[8/5] w-full rounded-lg object-cover" />
                  <div className="flex items-center justify-between"><p className="text-sm font-semibold text-brand">{p.category}</p><span className="rounded-full bg-sky/15 px-3 py-1 text-xs font-semibold text-brand">{p.status}</span></div>
                  <h2 className="mt-2 text-2xl">{p.title}</h2>
                  <p className="mt-3 flex-1 text-[15px] leading-relaxed">{p.text}</p>
                  <div className="mt-6 flex flex-wrap gap-2 border-t border-line pt-5">
                    {p.stack.map((s) => <span key={s} className="rounded-full bg-sand px-3 py-1 text-xs font-medium text-ink">{s}</span>)}
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </section>
      <CTA />
    </>
  )
}
