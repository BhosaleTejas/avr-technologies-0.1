import { useState } from 'react'
import { Mail, MapPin, CheckCircle2, CalendarDays } from 'lucide-react'
import PageHeader from '../components/PageHeader'
import Button from '../components/Button'
import useTitle from '../useTitle'
import { company } from '../data'
import { submitForm } from '../lib/submitForm'

const field = 'mt-2 w-full rounded-lg border border-line bg-white px-4 py-3 text-ink placeholder:text-slate/60 focus:border-brand focus:outline-none'

export default function Contact() {
  useTitle('Contact')
  const [state, setState] = useState('idle')

  const onSubmit = async (e) => {
    e.preventDefault()
    setState('sending')
    const ok = await submitForm('contact', Object.fromEntries(new FormData(e.target)))
    setState(ok ? 'ok' : 'err')
  }

  return (
    <>
      <PageHeader title="Contact" text="Business enquiries, partnerships and research collaboration are all welcome." />
      <section className="section">
        <div className="container-x grid gap-14 lg:grid-cols-[1fr_1.4fr]">
          <div className="space-y-6">
            <div className="flex gap-4"><Mail className="mt-1 text-brand" /><div><p className="font-semibold text-ink">Email</p><a href={`mailto:${company.email}`} className="hover:text-brand">{company.email}</a></div></div>
            <div className="flex gap-4"><MapPin className="mt-1 text-brand" /><div><p className="font-semibold text-ink">Location</p><p>{company.location}</p></div></div>
            {company.calendar && <div className="flex gap-4"><CalendarDays className="mt-1 text-brand" /><div><p className="font-semibold text-ink">Book a call</p><a href={company.calendar} target="_blank" rel="noreferrer" className="hover:text-brand">Pick a time that suits you</a></div></div>}
            <p className="max-w-sm leading-relaxed">We reply to every enquiry within two business days.</p>
          </div>

          {state === 'ok' ? (
            <div role="status" className="flex items-start gap-4 rounded-xl border border-line bg-white p-8">
              <CheckCircle2 className="flex-none text-brand" size={28} />
              <div><h2 className="text-2xl">Message received</h2><p className="mt-2">Thank you. We’ll be in touch within two business days.</p></div>
            </div>
          ) : (
            <form onSubmit={onSubmit} className="rounded-xl border border-line bg-white p-6 sm:p-8">
              <p className="hidden"><label>Leave empty<input name="bot-field" tabIndex={-1} autoComplete="off" /></label></p>
              <div className="grid gap-5 sm:grid-cols-2">
                <label className="text-sm font-semibold text-ink">Name<input name="name" required className={field} /></label>
                <label className="text-sm font-semibold text-ink">Email<input name="email" type="email" required className={field} /></label>
                <label className="text-sm font-semibold text-ink">Company<input name="company" className={field} /></label>
                <label className="text-sm font-semibold text-ink">Enquiry type
                  <select name="type" className={field}><option>Business enquiry</option><option>Partnership</option><option>Research collaboration</option><option>Other</option></select>
                </label>
              </div>
              <label className="mt-5 block text-sm font-semibold text-ink">Message<textarea name="message" rows={5} required className={field} /></label>
              {state === 'err' && <p role="alert" className="mt-4 text-sm text-red-600">Could not send your message. Please try again or email us directly.</p>}
              <Button type="submit" disabled={state === 'sending'} className="mt-6 disabled:opacity-60">{state === 'sending' ? 'Sending…' : 'Send message'}</Button>
            </form>
          )}
        </div>
      </section>
    </>
  )
}
