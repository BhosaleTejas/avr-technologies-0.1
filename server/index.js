import http from 'node:http'
import { processSubmission } from '../shared/submissionHandler.js'

const PORT = Number(process.env.PORT || 3001)
const MAX_BODY_BYTES = 1024 * 1024

function getCorsOrigin(reqOrigin) {
  const configured = (process.env.CORS_ORIGIN || '').trim()
  if (!configured) return '*'
  const allowed = configured.split(',').map((s) => s.trim()).filter(Boolean)
  if (reqOrigin && allowed.includes(reqOrigin)) return reqOrigin
  return allowed[0] || '*'
}

function sendJson(res, statusCode, payload, corsOrigin) {
  res.writeHead(statusCode, {
    'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': corsOrigin,
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
  })
  res.end(JSON.stringify(payload))
}

function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    let bytes = 0
    const chunks = []
    req.on('data', (chunk) => {
      bytes += chunk.length
      if (bytes > MAX_BODY_BYTES) {
        reject(new Error('Payload too large'))
        req.destroy()
        return
      }
      chunks.push(chunk)
    })
    req.on('end', () => {
      try {
        resolve(JSON.parse(Buffer.concat(chunks).toString('utf8') || '{}'))
      } catch {
        reject(new Error('Invalid JSON payload'))
      }
    })
    req.on('error', reject)
  })
}

export function createServer() {
  return http.createServer(async (req, res) => {
    const corsOrigin = getCorsOrigin(req.headers.origin)
    const path = (req.url || '/').split('?')[0]

    if (req.method === 'OPTIONS') {
      res.writeHead(204, {
        'Access-Control-Allow-Origin': corsOrigin,
        'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type',
      })
      res.end()
      return
    }

    if (req.method === 'GET' && (path === '/' || path === '/health')) {
      sendJson(res, 200, { ok: true, service: 'avr-technologies-backend' }, corsOrigin)
      return
    }

    if (req.method === 'POST' && path === '/api/submit') {
      let payload
      try {
        payload = await readJsonBody(req)
      } catch (err) {
        const status = err.message === 'Payload too large' ? 413 : 400
        sendJson(res, status, { ok: false, error: err.message }, corsOrigin)
        return
      }
      const result = await processSubmission(payload)
      sendJson(res, result.statusCode, result.body, corsOrigin)
      return
    }

    sendJson(res, 404, { ok: false, error: 'Not found' }, corsOrigin)
  })
}

const isMain = process.argv[1] && import.meta.url.endsWith(process.argv[1].replace(/\\/g, '/'))
if (isMain) {
  createServer().listen(PORT, () => {
    console.log(`AVR backend listening on port ${PORT}`)
  })
}
