import useTitle from '../useTitle'
import PageHeader from '../components/PageHeader'
import SectionHeading from '../components/SectionHeading'
import FounderPhoto from '../components/FounderPhoto'
import CTA from '../components/CTA'
import { Eye, Target, ShieldCheck, Lightbulb, Handshake } from 'lucide-react'

const values = [
  { icon: ShieldCheck, title: 'Integrity', text: 'Honest advice, clear communication and work we are proud to put our name to.' },
  { icon: Lightbulb, title: 'Curiosity', text: 'We keep learning, testing and questioning so our solutions keep improving.' },
  { icon: Handshake, title: 'Partnership', text: 'We work alongside our clients as one team, with shared goals.' },
]

export default function About() {
  useTitle('About')
  return (
    <>
      <PageHeader title="About AVR Technologies" text="Amruta Vision & Research Technologies (AVR) is an engineering and research company focused on data, artificial intelligence and cloud technology." />

      <div className="container-x pt-14"><img src="/images/brand-wall.jpg" alt="" className="aspect-video w-full rounded-2xl border border-line object-cover shadow-xl shadow-brand/10" /></div>
      <section className="section">
        <div className="container-x grid gap-10 lg:grid-cols-2">
          <SectionHeading title="Our story" />
          <div className="space-y-5 text-lg leading-relaxed">
            {/* TODO: replace with your real company story */}
            <p>AVR Technologies was founded on the belief that strong engineering and honest research create lasting value. Write your origin story here: what you saw in the industry, and why you decided to build something different.</p>
            <p>Today we help organisations design data platforms, apply AI responsibly and build software that is reliable and easy to evolve.</p>
          </div>
        </div>
      </section>

      <section className="section bg-sand">
        <div className="container-x grid gap-6 md:grid-cols-2">
          <div className="card"><span className="chip"><Eye size={22} strokeWidth={1.75} /></span><h2 className="mt-5 text-2xl">Our vision</h2>
            <p className="mt-3 leading-relaxed">To be a trusted global name in data and AI engineering, known for work that turns vision into lasting capability.</p></div>
          <div className="card"><span className="chip"><Target size={22} strokeWidth={1.75} /></span><h2 className="mt-5 text-2xl">Our mission</h2>
            <p className="mt-3 leading-relaxed">To engineer dependable technology and advance practical research, helping organisations make better decisions and build with confidence.</p></div>
        </div>
      </section>

      <section className="section">
        <div className="container-x">
          <SectionHeading title="What we value" />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {values.map(({ icon: Icon, title, text }) => (
              <div key={title} className="card"><span className="chip"><Icon size={22} strokeWidth={1.75} /></span><h3 className="mt-4 text-xl">{title}</h3><p className="mt-2 text-[15px] leading-relaxed">{text}</p></div>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-sand">
        <div className="container-x grid items-center gap-12 md:grid-cols-[auto_1fr]">
          <FounderPhoto />
          <div>
            <SectionHeading title="Our founder" />
            {/* TODO: replace with real founder details */}
            <p className="mt-6 max-w-xl text-lg leading-relaxed"><B></>Tejas Uttam Bhosale<B></> is the Founder & Technology Lead of AVR Technologies, focused on building innovative and practical technology solutions. With a passion for Data Engineering, Artificial Intelligence, Cloud Computing and Research, he aims to bridge the gap between ideas and real-world applications. His focus is on exploring emerging technologies, developing scalable solutions and creating meaningful digital impact through innovation and engineering.

**Where Vision Creates the Future.**</p>
          </div>
        </div>
      </section>
      <CTA />
    </>
  )
}
