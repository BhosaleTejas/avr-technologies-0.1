import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Search, CornerDownLeft } from 'lucide-react'
import { company } from '../data'

const items = [
  { label: 'Home', to: '/' }, { label: 'About AVR', to: '/about' }, { label: 'Services', to: '/services' },
  { label: 'Industries', to: '/industries' }, { label: 'Research & Innovation', to: '/research' },
  { label: 'Technology', to: '/technology' }, { label: 'Projects & Lab', to: '/projects' },
  { label: 'Free data maturity assessment', to: '/assessment' }, { label: 'Contact us', to: '/contact' },
  { label: `Email ${company.email}`, href: `mailto:${company.email}` },
]

export default function CommandPalette() {
  const [open, setOpen] = useState(false)
  const [q, setQ] = useState('')
  const [idx, setIdx] = useState(0)
  const nav = useNavigate()
  const list = items.filter((i) => i.label.toLowerCase().includes(q.toLowerCase()))

  useEffect(() => {
    const key = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); setOpen((o) => !o) }
      if (e.key === 'Escape') setOpen(false)
    }
    const evt = () => setOpen(true)
    window.addEventListener('keydown', key)
    window.addEventListener('avr:palette', evt)
    return () => { window.removeEventListener('keydown', key); window.removeEventListener('avr:palette', evt) }
  }, [])
  useEffect(() => { if (open) { setQ(''); setIdx(0) } }, [open])

  const go = (i) => {
    if (!i) return
    setOpen(false)
    i.href ? (window.location.href = i.href) : nav(i.to)
  }
  const onKey = (e) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); setIdx((n) => Math.min(n + 1, list.length - 1)) }
    if (e.key === 'ArrowUp') { e.preventDefault(); setIdx((n) => Math.max(n - 1, 0)) }
    if (e.key === 'Enter') go(list[idx])
  }
  if (!open) return null
  return (
    <div className="fixed inset-0 z-[70] flex items-start justify-center bg-deep/60 p-4 pt-24 backdrop-blur-sm" onClick={() => setOpen(false)} role="dialog" aria-modal="true" aria-label="Search">
      <div className="w-full max-w-lg overflow-hidden rounded-2xl border border-line bg-white shadow-2xl" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center gap-3 border-b border-line px-5">
          <Search size={18} className="text-brand" />
          <input autoFocus value={q} onChange={(e) => { setQ(e.target.value); setIdx(0) }} onKeyDown={onKey} placeholder="Search pages and actions…" className="w-full bg-transparent py-4 text-ink outline-none placeholder:text-slate/60" />
        </div>
        <ul className="max-h-72 overflow-y-auto p-2">
          {list.length === 0 && <li className="px-4 py-6 text-center text-sm">No results</li>}
          {list.map((i, n) => (
            <li key={i.label}>
              <button onClick={() => go(i)} onMouseEnter={() => setIdx(n)} className={`flex w-full items-center justify-between rounded-lg px-4 py-3 text-left text-sm ${n === idx ? 'bg-sand text-ink' : ''}`}>
                {i.label}{n === idx && <CornerDownLeft size={14} className="text-brand" />}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
