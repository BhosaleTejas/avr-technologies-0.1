export default function SectionHeading({ title, text, center = false }) {
  return (
    <div className={`max-w-2xl ${center ? 'mx-auto text-center' : ''}`}>
      <h2 className="text-3xl leading-tight sm:text-4xl">{title}</h2>
      <span className={`mt-5 block h-1 w-14 rounded-full bg-gradient-to-r from-brand to-sky ${center ? 'mx-auto' : ''}`} />
      {text && <p className="mt-5 text-base leading-relaxed sm:text-lg">{text}</p>}
    </div>
  )
}
