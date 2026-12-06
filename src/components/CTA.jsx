import Button from './Button'

export default function CTA({ title = 'Let’s build something that lasts.', text = 'Tell us about your data, platform or product challenge. We’ll respond within two business days.' }) {
  return (
    <section className="section relative overflow-hidden bg-deep dark-glow">
      <div className="container-x relative text-center">
        <h2 className="mx-auto max-w-2xl text-3xl text-white sm:text-4xl">{title}</h2>
        <p className="mx-auto mt-5 max-w-xl text-lg text-white/70">{text}</p>
        <Button to="/contact" variant="light" className="mt-8">Start a conversation</Button>
      </div>
    </section>
  )
}
