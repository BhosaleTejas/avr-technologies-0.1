import useTitle from '../useTitle'
import PageHeader from '../components/PageHeader'
import CTA from '../components/CTA'
import PipelineDemo from '../components/PipelineDemo'
import { techGroups } from '../data'

export default function Technology() {
  useTitle('Technology')
  return (
    <>
      <PageHeader title="Our technology ecosystem" text="We choose tools for fit and longevity, and we stay vendor-aware rather than vendor-bound." />
      <div className="container-x pt-14"><img src="/images/hero-platform.svg" alt="Layered data platform" className="mx-auto w-full max-w-2xl rounded-2xl border border-line" /></div>
      <section className="section">
        <div className="container-x grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {techGroups.map((g) => (
            <div key={g.title} className="card">
              <h2 className="text-xl">{g.title}</h2>
              <div className="mt-5 flex flex-wrap gap-2">
                {g.items.map((i) => <span key={i} className="rounded-full border border-line bg-ivory px-4 py-1.5 text-sm font-medium text-ink">{i}</span>)}
              </div>
            </div>
          ))}
        </div>
      </section>
      <PipelineDemo />
      <CTA />
    </>
  )
}
