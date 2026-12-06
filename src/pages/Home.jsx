import useTitle from '../useTitle'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import Button from '../components/Button'
import SectionHeading from '../components/SectionHeading'
import FounderPhoto from '../components/FounderPhoto'
import CTA from '../components/CTA'
import Reveal from '../components/Reveal'
import Counter from '../components/Counter'
import Explorer from '../components/Explorer'
import Marquee from '../components/Marquee'
import PipelineDemo from '../components/PipelineDemo'
import NetworkBackground from '../components/NetworkBackground'
import { capabilities, techGroups, approach, research, services, why } from '../data'

const fade = (i) => ({ initial: { opacity: 0, y: 18 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.7, delay: i * 0.12, ease: 'easeOut' } })
const stats = [
  [services.length, 'Core disciplines'], [capabilities.length, 'Capabilities'],
  [techGroups.flatMap((g) => g.items).length, 'Technologies'], [approach.length, 'Stage approach'],
]

export default function Home() {
  useTitle('')
  return (
    <>
      <section className="hero-bg relative overflow-hidden">
        <NetworkBackground />
        <div className="container-x relative grid items-center gap-14 py-20 sm:py-28 lg:grid-cols-[1.25fr_1fr]">
          <div>
            <motion.h1 {...fade(0)} className="text-5xl leading-[1.05] sm:text-6xl lg:text-7xl">Where Vision Creates the Future.</motion.h1>
            <motion.p {...fade(1)} className="mt-7 max-w-xl text-lg leading-relaxed">AVR Technologies is an engineering and research company building data platforms, artificial intelligence and cloud software for organisations that plan for the long term.</motion.p>
            <motion.div {...fade(2)} className="mt-9 flex flex-wrap gap-3">
              <Button to="/services">Explore our services</Button>
              <Button to="/contact" variant="outline">Contact us</Button>
            </motion.div>
            <motion.p {...fade(3)} className="mt-8 flex flex-wrap items-center gap-x-3 font-serif text-lg italic text-ink">
              Innovate <i className="h-1.5 w-1.5 rounded-full bg-sky" /> Analyze <i className="h-1.5 w-1.5 rounded-full bg-sky" /> Transform
            </motion.p>
          </div>
          <motion.figure {...fade(3)} className="relative">
            <div aria-hidden className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-brand/25 to-sky/20 blur-2xl" />
            <img src="/images/brand-wall.jpg" alt="AVR, Amruta Vision & Research Technologies" className="relative aspect-video w-full rounded-2xl border-2 border-white object-cover shadow-2xl shadow-brand/20" />
          </motion.figure>
        </div>
        <div className="container-x relative pb-14">
          <dl className="grid grid-cols-2 gap-6 border-t border-line pt-8 md:grid-cols-4">
            {stats.map(([n, l]) => (
              <div key={l}><dd className="font-serif text-4xl text-ink"><Counter to={n} /></dd><dt className="mt-1 text-sm">{l}</dt></div>
            ))}
          </dl>
        </div>
      </section>

      <Marquee />

      <section className="section">
        <div className="container-x grid gap-10 lg:grid-cols-2">
          <Reveal><SectionHeading title="Engineering with clarity and intent" /></Reveal>
          <Reveal delay={0.1} className="space-y-5 text-lg leading-relaxed">
            <p>AVR Technologies combines practical engineering with ongoing research. We help organisations turn data into dependable systems and ideas into working technology.</p>
            <p>Every engagement is shaped by a simple belief: good technology is understood, well built and made to last.</p>
            <Link to="/about" className="inline-flex items-center gap-2 font-semibold text-ink hover:text-brand">About AVR <ArrowRight size={16} /></Link>
          </Reveal>
        </div>
      </section>

      <section className="section bg-sand">
        <div className="container-x">
          <Reveal><SectionHeading title="What we do" text="Select a discipline to see how we approach it." /></Reveal>
          <Reveal className="mt-12"><Explorer /></Reveal>
        </div>
      </section>

      <PipelineDemo />

      <section className="section">
        <div className="container-x">
          <Reveal><SectionHeading title="Our capabilities" text="Six disciplines that work together, from data foundations to intelligent applications." /></Reveal>
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {capabilities.map(({ icon: Icon, title, text }, i) => (
              <Reveal key={title} delay={(i % 3) * 0.08}>
                <div className="card h-full">
                  <span className="chip"><Icon size={22} strokeWidth={1.75} /></span>
                  <h3 className="mt-5 text-xl">{title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed">{text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-sand">
        <div className="container-x">
          <Reveal><SectionHeading title="Why organisations choose AVR" text="Four principles shape how we work with every client." /></Reveal>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {why.map(({ icon: Icon, title, text }, i) => (
              <Reveal key={title} delay={i * 0.08}>
                <div className="card h-full"><span className="chip"><Icon size={22} strokeWidth={1.75} /></span><h3 className="mt-5 text-xl">{title}</h3><p className="mt-2 text-[15px] leading-relaxed">{text}</p></div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-deep dark-glow">
        <div className="container-x">
          <Reveal>
            <h2 className="max-w-2xl text-3xl text-ivory sm:text-4xl">Our approach</h2>
            <span className="mt-5 block h-1 w-14 rounded-full bg-gradient-to-r from-brand to-sky" />
          </Reveal>
          <ol className="relative mt-14 grid gap-10 md:grid-cols-4">
            <span aria-hidden className="absolute left-0 right-0 top-4 hidden h-px bg-ivory/15 md:block" />
            {approach.map((a, i) => (
              <Reveal key={a.title} delay={i * 0.12}>
                <li className="relative list-none">
                  <span className="relative flex h-8 w-8 items-center justify-center rounded-full border border-brand bg-deep font-serif text-sm text-ivory">{i + 1}</span>
                  <h3 className="mt-5 text-2xl text-ivory">{a.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-ivory/65">{a.text}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="section">
        <div className="container-x">
          <Reveal><SectionHeading title="Research & innovation" text="We invest in understanding what is next, so our clients benefit from it sooner." /></Reveal>
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {research.slice(0, 3).map((r, i) => (
              <Reveal key={r.title} delay={i * 0.1}>
                <div className="border-t border-brand pt-5"><h3 className="text-xl">{r.title}</h3><p className="mt-2 text-[15px] leading-relaxed">{r.text}</p></div>
              </Reveal>
            ))}
          </div>
          <Link to="/research" className="mt-10 inline-flex items-center gap-2 font-semibold text-ink hover:text-brand">All research areas <ArrowRight size={16} /></Link>
        </div>
      </section>

      <section className="section bg-sand">
        <div className="container-x grid items-center gap-12 md:grid-cols-[auto_1fr]">
          <Reveal><FounderPhoto /></Reveal>
          <Reveal delay={0.1}>
            <SectionHeading title="Meet the founder" />
            {/* TODO: replace with the founder's real name and biography */}
            <p className="mt-6 max-w-xl text-lg leading-relaxed"><strong>Tejas Uttam Bhosale</strong> is the Founder & Technology Lead of
  AVR Technologies, passionate about technology, innovation and research.
  His vision is to transform innovative ideas into impactful technology solutions.</p>
            <p><strong>Where Vision Creates the Future.</strong></p>
            <Link to="/about" className="mt-6 inline-flex items-center gap-2 font-semibold text-ink hover:text-brand">Read our story <ArrowRight size={16} /></Link>
          </Reveal>
        </div>
      </section>
      <section className="section">
        <div className="container-x">
          <Reveal>
            <div className="grid items-center gap-8 rounded-3xl bg-gradient-to-br from-brand to-[#1747A8] p-8 text-white shadow-2xl shadow-brand/20 sm:p-12 md:grid-cols-[1fr_auto]">
              <div>
                <h2 className="text-3xl text-white sm:text-4xl">How mature is your data?</h2>
                <p className="mt-3 max-w-xl text-white/80">Answer eight quick questions and get a personalised score with the areas to focus on first. Free, and it takes two minutes.</p>
              </div>
              <Button to="/assessment" variant="light">Take the free assessment</Button>
            </div>
          </Reveal>
        </div>
      </section>
      <CTA />
    </>
  )
}
