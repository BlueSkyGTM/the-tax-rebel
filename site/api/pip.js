// Pipelines & Patterns' Socratic drawer adapted to the EA course.
// The client selects identifiers. Rebuild public context here, never accept page HTML or notebook data.
import { prepare } from '../src/pip-context.js'
const gateway = 'https://ai-gateway.vercel.sh/v1'
const model = 'recursive/flint-v1.1'
const limits = new Map()
function allow(ip) {
  const now = Date.now()
  if (limits.size > 2000) for (const [k, v] of limits) if (v.end < now) limits.delete(k)
  let slot = limits.get(ip)
  if (!slot || slot.end <= now) limits.set(ip, (slot = { n: 0, end: now + 60000 }))
  return ++slot.n <= 10
}
export default async function pip(req, res) {
  const send = (status, body) => {
    res.setHeader('Cache-Control', 'no-store')
    res.setHeader('Content-Type', 'application/json')
    res.statusCode = status
    res.end(JSON.stringify(body))
  }
  if (req.method !== 'POST') return send(405, { error: 'POST required' })
  if (
    !req.headers['content-type']?.startsWith('application/json') ||
    req.headers['sec-fetch-site'] === 'cross-site'
  )
    return send(403, { error: 'Open Pip from the course.' })
  if (!allow(req.headers['x-real-ip'] || 'local')) return send(429, { error: 'Try again shortly.' })
  const unavailable = (reason) => {
    // Never log chats, credentials, or provider response bodies.
    console.warn('Pip fallback', reason)
    send(503, { error: 'Use the lesson guide.' })
  }
  try {
    const messages = prepare(req.body)
    if (!messages) return send(400, { error: 'Check the lesson and message.' })
    const router = process.env.OPENROUTER_API_KEY
    const token = router || req.headers['x-vercel-oidc-token'] || process.env.VERCEL_OIDC_TOKEN
    if (!token) return unavailable('identity')
    const signal = AbortSignal.timeout(20000)
    if (!router) {
      const models = await fetch(gateway + '/models', { signal })
      const pricing = (await models.json()).data.find((entry) => entry.id === model)?.pricing
      if (
        !pricing ||
        !('input' in pricing) ||
        !('output' in pricing) ||
        !Object.values(pricing).every((v) => v === '0' || v === 0)
      )
        return unavailable('model-price')
    }
    const upstream = await fetch(
      (router ? 'https://openrouter.ai/api/v1' : gateway) + '/chat/completions',
      {
        method: 'POST',
        headers: { Authorization: 'Bearer ' + token, 'Content-Type': 'application/json' },
        signal,
        body: JSON.stringify({
          model: router ? 'openrouter/free' : model,
          messages,
          max_tokens: 1400,
          temperature: 0.3,
        }),
      },
    )
    if (!upstream.ok) {
      const reason = (await upstream.json().catch(() => ({}))).error?.message || ''
      const category = /payment method|credit card/i.test(reason)
        ? 'payment-method'
        : /free tier|free plan/i.test(reason)
          ? 'free-tier'
          : /restricted|not allowed|policy/i.test(reason)
            ? 'policy'
            : /credit|balance/i.test(reason)
              ? 'credits'
              : /permission|scope|authorized/i.test(reason)
                ? 'authorization'
                : 'upstream'
      return unavailable((router ? 'router-' : 'gateway-') + upstream.status + '-' + category)
    }
    const choice = (await upstream.json()).choices?.[0]
    const reply = choice?.message?.content
    if (typeof reply !== 'string' || !reply.trim() || reply.includes('<think>'))
      return unavailable(choice?.finish_reason === 'length' ? 'length' : 'empty')
    return send(200, { reply: reply.trim().slice(0, 1600) })
  } catch (error) {
    return unavailable(error.name === 'TimeoutError' ? 'timeout' : 'service')
  }
}
