import { useState, useEffect } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Menu, X, Search } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'
import Button from './Button'

const links = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/services', label: 'Services' },
  { to: '/industries', label: 'Industries' },
  { to: '/research', label: 'Research' },
  { to: '/technology', label: 'Technology' },
  { to: '/projects', label: 'Projects' },
]

export function Logo({ light = false }) {
  return (
    <span className="flex items-center gap-3">
      <img src="/logo.svg" alt="" className="h-10 w-10" />
      <span className="leading-tight">
        <span className={`block text-lg font-extrabold tracking-tight ${light ? 'text-white' : 'text-ink'}`}>AV Research <span className="font-semibold text-brand">Tech</span></span>
        <span className={`hidden text-[11px] sm:block ${light ? 'text-white/60' : 'text-slate'}`}>Where Vision Creates the Future</span>
      </span>
    </span>
  )
}

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => setOpen(false), [pathname])
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const linkCls = ({ isActive }) =>
    `text-sm font-medium transition-colors hover:text-ink ${isActive ? 'text-ink' : 'text-slate'}`

  return (
    <header className={`sticky top-0 z-50 border-b transition-colors ${scrolled || open ? 'border-line bg-ivory/95 backdrop-blur' : 'border-transparent bg-ivory'}`}>
      <div className="container-x flex h-20 items-center justify-between">
        <Link to="/" aria-label="AV Research Tech home"><Logo /></Link>

        <nav className="hidden items-center gap-6 xl:gap-8 lg:flex" aria-label="Main">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.to === '/'} className={linkCls}>{l.label}</NavLink>
          ))}
          <button onClick={() => window.dispatchEvent(new Event('avresearch:palette'))} aria-label="Search" className="rounded-full border border-line p-2.5 text-slate hover:border-brand hover:text-brand"><Search size={16} /></button>
          <Button to="/contact" className="!px-5 !py-2.5">Contact</Button>
        </nav>

        <button className="rounded-md p-2 text-ink lg:hidden" onClick={() => setOpen(!open)}
          aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open}>
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-t border-line bg-ivory lg:hidden" aria-label="Mobile">
            <div className="container-x flex flex-col gap-1 py-4">
              {[...links, { to: '/contact', label: 'Contact' }].map((l) => (
                <NavLink key={l.to} to={l.to} end={l.to === '/'} className={({ isActive }) =>
                  `rounded-lg px-3 py-3 text-base font-medium ${isActive ? 'bg-sand text-ink' : 'text-slate'}`}>{l.label}</NavLink>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
