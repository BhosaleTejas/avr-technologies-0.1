import useTitle from '../useTitle'
import PageHeader from '../components/PageHeader'
import CTA from '../components/CTA'
import { industries } from '../data'

export default function Industries() {
  useTitle('Industries')
  return (
    <>
      <PageHeader title="Industries" text="Data and AI challenges look different in every sector. Our engineering approach adapts to yours." />
      <section className="section">
        <div className="container-x grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {industries.map(({ icon: Icon, title, text }) => (
            <div key={title} className="card">
              <span className="chip"><Icon size={22} strokeWidth={1.75} /></span>
              <h2 className="mt-5 text-xl">{title}</h2>
              <p className="mt-2 text-[15px] leading-relaxed">{text}</p>
            </div>
          ))}
        </div>
      </section>
      <CTA />
    </>
  )
}
