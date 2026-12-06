export default function PageHeader({ title, text }) {
  return (
    <section className="hero-bg border-b border-line bg-sand">
      <div className="container-x py-16 sm:py-24">
        <h1 className="max-w-3xl text-4xl leading-tight sm:text-5xl">{title}</h1>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed">{text}</p>
      </div>
    </section>
  )
}
