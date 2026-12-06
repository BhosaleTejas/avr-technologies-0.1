import useTitle from '../useTitle'
import PageHeader from '../components/PageHeader'
import CTA from '../components/CTA'
import { research } from '../data'

export default function Research() {
  useTitle('Research & Innovation')
  return (
    <>
      <PageHeader title="Research & Innovation" text="We explore emerging technology with a practical question in mind: where does it create real value?" />
      <div className="container-x pt-14"><img src="/images/research.svg" alt="" className="aspect-[3/1] w-full rounded-2xl border border-line object-cover" /></div>
      <section className="section">
        <div className="container-x grid gap-x-12 gap-y-12 md:grid-cols-2">
          {research.map((r) => (
            <article key={r.title} className="border-t border-brand pt-6">
              <h2 className="text-2xl">{r.title}</h2>
              <p className="mt-3 text-lg leading-relaxed">{r.text}</p>
            </article>
          ))}
        </div>
      </section>
      <CTA title="Interested in collaborating on research?" text="We welcome partnerships with organisations, universities and fellow practitioners." />
    </>
  )
}
