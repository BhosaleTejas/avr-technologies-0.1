import { supabase, isSupabaseConfigured } from './supabase'

async function insertIntoSupabase(formType, data) {
  if (!isSupabaseConfigured || !supabase) return false

  if (formType === 'contact') {
    const { error } = await supabase.from('contact_submissions').insert({
      name: String(data.name || '').trim(),
      email: String(data.email || '').trim(),
      company: String(data.company || '').trim(),
      enquiry_type: String(data.type || 'Business enquiry').trim(),
      message: String(data.message || '').trim(),
    })
    return !error
  }

  if (formType === 'assessment') {
    const rawScore = Number(data.scoreValue ?? String(data.score ?? '0').replace('%', ''))
    const score = Number.isFinite(rawScore) ? Math.min(100, Math.max(0, Math.round(rawScore))) : 0
    const focusAreas = Array.isArray(data.focusAreas)
      ? data.focusAreas
      : String(data.focus || '')
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean)

    const { error } = await supabase.from('assessment_submissions').insert({
      name: String(data.name || '').trim(),
      email: String(data.email || '').trim(),
      score,
      level: String(data.level || 'Foundational').trim(),
      focus_areas: focusAreas,
      answers: Array.isArray(data.answers) ? data.answers : [],
    })
    return !error
  }

  return false
}

async function submitToNetlifyForms(formType, data) {
  if (import.meta.env.DEV) return false
  try {
    const flatData = Object.fromEntries(
      Object.entries(data).map(([key, value]) => [
        key,
        typeof value === 'object' ? JSON.stringify(value) : String(value ?? ''),
      ]),
    )
    const body = new URLSearchParams({ 'form-name': formType, ...flatData }).toString()
    const res = await fetch('/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body,
    })
    return res.ok
  } catch {
    return false
  }
}

function getSubmitEndpoint() {
  const apiUrl = import.meta.env.VITE_API_URL?.trim().replace(/\/+$/, '')
  return apiUrl ? `${apiUrl}/api/submit` : '/.netlify/functions/submit'
}

export async function submitForm(formType, data) {
  if (data['bot-field']) return true

  // 1. Primary path: Render backend (if VITE_API_URL is set) or Netlify serverless function
  let fnOk = false
  let savedViaFn = false
  try {
    const res = await fetch(getSubmitEndpoint(), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ formType, data }),
    })
    if (res.ok) {
      const json = await res.json().catch(() => null)
      if (json?.ok) {
        fnOk = true
        savedViaFn = Boolean(json.savedToDatabase)
      }
    }
  } catch {
    // Backend server not reachable — fall through to client/Netlify fallbacks
  }

  // 2. Ensure Supabase persistence if the function wasn't available or didn't write to DB
  let dbOk = savedViaFn
  if (!dbOk && isSupabaseConfigured) {
    dbOk = await insertIntoSupabase(formType, data)
  }

  if (fnOk || dbOk) return true

  // 3. Production fallback: Netlify Forms (supports Netlify email notifications)
  const netlifyOk = await submitToNetlifyForms(formType, data)
  if (netlifyOk) return true

  // 4. Local Vite dev without .env or netlify dev configured
  if (import.meta.env.DEV && !isSupabaseConfigured) {
    console.warn('[dev] Backend not configured (.env missing); logging submission locally:', formType, data)
    return true
  }

  return false
}
