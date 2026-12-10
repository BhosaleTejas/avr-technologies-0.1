import { Link } from 'react-router-dom'
import { Linkedin, Github, Mail, MapPin } from 'lucide-react'
import { Logo } from './Navbar'
import { company } from '../data'

const cols = [
  { to: '/about', label: 'About' }, { to: '/services', label: 'Services' }, { to: '/industries', label: 'Industries' },
  { to: '/research', label: 'Research' }, { to: '/technology', label: 'Technology' },
  { to: '/projects', label: 'Projects' }, { to: '/assessment', label: 'Free assessment' }, { to: '/contact', label: 'Contact' },
]

export default function Footer() {
  return (
    <footer className="bg-deep dark-glow text-white/70">
      <div className="container-x grid gap-10 py-16 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Logo light />
          <p className="mt-5 max-w-sm text-sm leading-relaxed">AV Research Tech is a research-led technology initiative focused on data engineering, artificial intelligence, cloud and software solutions.</p>
          <div className="mt-6 flex gap-3">
            <a href={company.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="rounded-full border border-white/20 p-2.5 hover:border-brand hover:text-brand"><Linkedin size={18} /></a>
            <a href={company.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="rounded-full border border-white/20 p-2.5 hover:border-brand hover:text-brand"><Github size={18} /></a>
          </div>
        </div>
        <div>
          <h3 className="font-sans text-sm font-semibold text-white">Explore</h3>
          <ul className="mt-4 grid grid-cols-2 gap-y-2 text-sm">
            {cols.map((c) => <li key={c.to}><Link to={c.to} className="hover:text-brand">{c.label}</Link></li>)}
          </ul>
        </div>
        <div>
          <h3 className="font-sans text-sm font-semibold text-white">Contact</h3>
          <ul className="mt-4 space-y-3 text-sm">
            <li className="flex items-center gap-2"><Mail size={16} className="text-brand" /><a href={`mailto:${company.email}`} className="hover:text-brand">{company.email}</a></li>
            <li className="flex items-center gap-2"><MapPin size={16} className="text-brand" />{company.location}</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-6 text-center text-xs">© {new Date().getFullYear()} AV Research Tech. All rights reserved.</div>
    </footer>
  )
}
