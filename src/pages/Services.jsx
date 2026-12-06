import useTitle from '../useTitle'
import { Check } from 'lucide-react'
import PageHeader from '../components/PageHeader'
import SectionHeading from '../components/SectionHeading'
import CTA from '../components/CTA'
import FAQ from '../components/FAQ'
import { services, approach, engagements } from '../data'

export default function Services() {
  useTitle('Services')
  return (
    <>
      <PageHeader title="Services" text="Four connected disciplines, delivered with engineering rigour from first idea to production." />
      <section className="section">
        <div className="container-x grid gap-6 md:grid-cols-2">
          {services.map(({ icon: Icon, image, title, text, points }) => (
            <article key={title} className="card">
              <img src={image} alt="" className="mb-6 aspect-[8/5] w-full rounded-lg object-cover" />
              <span className="chip"><Icon size={22} strokeWidth={1.75} /></span>
              <h2 className="mt-5 text-2xl">{title}</h2>
              <p className="mt-2 leading-relaxed">{text}</p>
              <ul className="mt-5 space-y-2.5 border-t border-line pt-5">
                {points.map((p) => (
                  <li key={p} className="flex items-start gap-3 text-[15px]"><Check size={18} className="mt-0.5 flex-none text-brand" />{p}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>
      <section className="section bg-sand">
        <div className="container-x">
          <SectionHeading title="Our approach" text="The same four stages guide every engagement." />
          <ol className="mt-12 grid gap-6 md:grid-cols-4">
            {approach.map((a, i) => (
              <li key={a.title} className="rounded-xl border border-line bg-white p-6">
                <span className="font-serif text-3xl text-brand">{i + 1}</span>
                <h3 className="mt-3 text-xl">{a.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed">{a.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className="section">
        <div className="container-x">
          <SectionHeading title="How we can work together" text="Flexible engagement models to suit the size and stage of your project." />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {engagements.map(({ icon: Icon, title, text }) => (
              <div key={title} className="card"><span className="chip"><Icon size={22} strokeWidth={1.75} /></span><h3 className="mt-5 text-xl">{title}</h3><p className="mt-2 text-[15px] leading-relaxed">{text}</p></div>
            ))}
          </div>
        </div>
      </section>
      <section className="section bg-sand"><div className="container-x"><SectionHeading title="Common questions" /><div className="mt-10 max-w-3xl"><FAQ /></div></div></section>
      <CTA />
    </>
  )
}
