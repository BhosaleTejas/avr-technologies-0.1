import { createClient } from '@supabase/supabase-js'
import nodemailer from 'nodemailer'

const DEFAULT_TO_EMAIL = 'avr.technologies.connect@gmail.com'
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

function getSupabaseClient() {
  const url = (process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL || '').trim()
  const key = (process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.VITE_SUPABASE_ANON_KEY || '').trim()
  if (!url || !key || url.includes('YOUR_PROJECT_ID')) return null
  return createClient(url, key, { auth: { persistSession: false } })
}

function buildEmailContent(formType, data) {
  if (formType === 'contact') {
    const subject = `[AVR Contact] ${data.type || 'Enquiry'} from ${data.name}`
    const text = [
      'New Contact Us submission from AVR Technologies website',
      '',
      `Name: ${data.name}`,
      `Email: ${data.email}`,
      `Company: ${data.company || '-'}`,
      `Enquiry Type: ${data.type || 'Business enquiry'}`,
      '',
      'Message:',
      data.message,
    ].join('\n')
    const html = `
      <h2>New Contact Us Submission</h2>
      <p><strong>Name:</strong> ${escapeHtml(data.name)}</p>
      <p><strong>Email:</strong> ${escapeHtml(data.email)}</p>
      <p><strong>Company:</strong> ${escapeHtml(data.company || '-')}</p>
      <p><strong>Enquiry Type:</strong> ${escapeHtml(data.type || 'Business enquiry')}</p>
      <p><strong>Message:</strong></p>
      <pre style="font-family:inherit;white-space:pre-wrap;background:#f8fafd;padding:12px;border-radius:8px;border:1px solid #e2e8f0;">${escapeHtml(data.message)}</pre>
    `
    return { subject, text, html }
  }

  const focusList = Array.isArray(data.focusAreas) ? data.focusAreas.join(', ') : (data.focus || '-')
  const subject = `[AVR Assessment] ${data.name} scored ${data.score}% (${data.level})`
  const text = [
    'New Data Maturity Assessment submission from AVR Technologies website',
    '',
    `Name: ${data.name}`,
    `Email: ${data.email}`,
    `Score: ${data.score}%`,
    `Maturity Level: ${data.level}`,
    `Top Focus Areas: ${focusList}`,
  ].join('\n')
  const html = `
    <h2>New Data Maturity Assessment Submission</h2>
    <p><strong>Name:</strong> ${escapeHtml(data.name)}</p>
    <p><strong>Email:</strong> ${escapeHtml(data.email)}</p>
    <p><strong>Score:</strong> ${escapeHtml(data.score)}%</p>
    <p><strong>Maturity Level:</strong> ${escapeHtml(data.level)}</p>
    <p><strong>Top Focus Areas:</strong> ${escapeHtml(focusList)}</p>
  `
  return { subject, text, html }
}

async function sendEmailNotification(formType, data) {
  const toEmail = (process.env.CONTACT_TO_EMAIL || DEFAULT_TO_EMAIL).trim()
  const { subject, text, html } = buildEmailContent(formType, data)

  const smtpUser = (process.env.SMTP_USER || '').trim()
  const smtpPass = (process.env.SMTP_PASS || '').trim()
  if (smtpUser && smtpPass && !smtpPass.includes('YOUR_GMAIL')) {
    const port = Number(process.env.SMTP_PORT || 465)
    const transporter = nodemailer.createTransport({
      host: (process.env.SMTP_HOST || 'smtp.gmail.com').trim(),
      port,
      secure: port === 465,
      auth: { user: smtpUser, pass: smtpPass },
    })
    await transporter.sendMail({
      from: `"AVR Technologies Website" <${smtpUser}>`,
      to: toEmail,
      replyTo: data.email,
      subject,
      text,
      html,
    })
    return true
  }

  const resendKey = (process.env.RESEND_API_KEY || '').trim()
  if (resendKey) {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${resendKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: process.env.RESEND_FROM_EMAIL || 'AVR Technologies <onboarding@resend.dev>',
        to: [toEmail],
        reply_to: data.email,
        subject,
        text,
        html,
      }),
    })
    if (!res.ok) {
      const errText = await res.text()
      throw new Error(`Resend error ${res.status}: ${errText}`)
    }
    return true
  }

  return false
}

/**
 * Validates, persists to Supabase, and emails AVR Technologies for Contact & Assessment forms.
 * Returns { statusCode, body } ready for both Netlify Functions and Render HTTP server.
 */
export async function processSubmission(payload) {
  const formType = payload?.formType
  const data = payload?.data || {}

  if (data['bot-field']) {
    return { statusCode: 200, body: { ok: true, ignored: true } }
  }

  if (formType !== 'contact' && formType !== 'assessment') {
    return { statusCode: 400, body: { ok: false, error: 'Unsupported formType' } }
  }

  const name = String(data.name || '').trim()
  const email = String(data.email || '').trim()
  if (!name || !EMAIL_RE.test(email)) {
    return { statusCode: 400, body: { ok: false, error: 'Valid name and email are required' } }
  }

  if (formType === 'contact' && !String(data.message || '').trim()) {
    return { statusCode: 400, body: { ok: false, error: 'Message is required' } }
  }

  let savedToDatabase = false
  let emailSent = false
  const errors = []

  const supabase = getSupabaseClient()
  if (supabase) {
    try {
      if (formType === 'contact') {
        const { error } = await supabase.from('contact_submissions').insert({
          name,
          email,
          company: String(data.company || '').trim(),
          enquiry_type: String(data.type || 'Business enquiry').trim(),
          message: String(data.message || '').trim(),
        })
        if (error) throw error
      } else {
        const rawScore = Number(data.scoreValue ?? String(data.score ?? '0').replace('%', ''))
        const score = Number.isFinite(rawScore) ? Math.min(100, Math.max(0, Math.round(rawScore))) : 0
        const focusAreas = Array.isArray(data.focusAreas)
          ? data.focusAreas
          : String(data.focus || '')
              .split(',')
              .map((s) => s.trim())
              .filter(Boolean)
        const { error } = await supabase.from('assessment_submissions').insert({
          name,
          email,
          score,
          level: String(data.level || 'Foundational').trim(),
          focus_areas: focusAreas,
          answers: Array.isArray(data.answers) ? data.answers : [],
        })
        if (error) throw error
      }
      savedToDatabase = true
    } catch (err) {
      errors.push(`Database: ${err.message}`)
    }
  }

  try {
    emailSent = await sendEmailNotification(formType, { ...data, name, email })
  } catch (err) {
    errors.push(`Email: ${err.message}`)
  }

  if (!savedToDatabase && !emailSent) {
    return {
      statusCode: 503,
      body: {
        ok: false,
        error: errors.length ? errors.join('; ') : 'Backend services are not configured yet',
      },
    }
  }

  return { statusCode: 200, body: { ok: true, savedToDatabase, emailSent, warnings: errors } }
}
