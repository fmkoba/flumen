import nodemailer from 'nodemailer'

export const runtime = 'nodejs'

const MAX_BODY_BYTES = 16_384
const MAX_ATTEMPTS = 5
const WINDOW_MS = 60_000
let attempts = 0
let windowStartedAt = 0

const emailPattern = /^[A-Za-z0-9.!#$%&'*+\/=?^_\x60{|}~-]+@[A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?(?:\.[A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?)+$/

function validEmail(value: string) {
  return value.length <= 254 && emailPattern.test(value) && !/[\r\n]/.test(value)
}

function failure(message: string, status: number) {
  return Response.json({ ok: false, message }, { status })
}

async function readBody(request: Request) {
  const reader = request.body?.getReader()
  if (!reader) throw new Error('Missing body')
  const decoder = new TextDecoder('utf-8', { fatal: true })
  let size = 0
  let text = ''
  try {
    while (true) {
      const { done, value } = await reader.read()
      if (done) break
      size += value.byteLength
      if (size > MAX_BODY_BYTES) {
        await reader.cancel()
        throw new Error('Body too large')
      }
      text += decoder.decode(value, { stream: true })
    }
    return JSON.parse(text + decoder.decode()) as unknown
  } finally {
    reader.releaseLock()
  }
}

function parseContact(value: unknown) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return null
  const data = value as Record<string, unknown>
  if (
    typeof data.name !== 'string' ||
    typeof data.email !== 'string' ||
    typeof data.phone !== 'string' ||
    typeof data.message !== 'string' ||
    data.website !== ''
  ) return null
  const name = data.name.trim()
  const email = data.email.trim()
  const phone = data.phone.trim()
  const message = data.message.trim()
  if (
    !name || name.length > 120 ||
    !validEmail(email) ||
    phone.length > 40 ||
    !message || message.length > 4000
  ) return null
  return { name, email, phone, message }
}

export async function POST(request: Request) {
  const { CONTACT_ENABLED, CONTACT_ALLOWED_ORIGIN, TITAN_SMTP_USER, TITAN_SMTP_PASSWORD, CONTACT_TO } = process.env
  // The endpoint stays disabled until the deployment has an approved abuse-control rule.
  if (
    CONTACT_ENABLED !== 'true' || !CONTACT_ALLOWED_ORIGIN ||
    !TITAN_SMTP_USER || !validEmail(TITAN_SMTP_USER) ||
    !TITAN_SMTP_PASSWORD || !CONTACT_TO || !validEmail(CONTACT_TO)
  ) return failure('Canal de contato temporariamente indisponível.', 503)

  if (request.headers.get('origin') !== CONTACT_ALLOWED_ORIGIN) {
    return failure('Origem da solicitação inválida.', 403)
  }

  if (request.headers.get('content-type')?.split(';')[0].trim() !== 'application/json') {
    return failure('Formato de solicitação inválido.', 415)
  }

  let contact
  try {
    contact = parseContact(await readBody(request))
  } catch {
    return failure('Solicitação inválida ou muito grande.', 400)
  }
  if (!contact) return failure('Confira os campos do formulário.', 400)

  // Defense in depth, per running instance. A distributed deployment also needs a WAF rule.
  const now = Date.now()
  if (now - windowStartedAt >= WINDOW_MS) {
    attempts = 0
    windowStartedAt = now
  }
  if (attempts >= MAX_ATTEMPTS) {
    return Response.json({ ok: false, message: 'Aguarde um minuto e tente novamente.' }, {
      status: 429,
      headers: { 'Retry-After': '60' },
    })
  }
  attempts += 1

  try {
    const transport = nodemailer.createTransport({
      host: 'smtp.titan.email',
      port: 465,
      secure: true,
      auth: { user: TITAN_SMTP_USER, pass: TITAN_SMTP_PASSWORD },
      connectionTimeout: 10_000,
      greetingTimeout: 10_000,
      socketTimeout: 15_000,
      disableFileAccess: true,
      disableUrlAccess: true,
    })
    const result = await transport.sendMail({
      from: { name: 'Flumen', address: TITAN_SMTP_USER },
      to: { name: '', address: CONTACT_TO },
      replyTo: { name: '', address: contact.email },
      subject: 'Nova solicitação de orçamento — Flumen',
      text: [
        'Nova solicitação recebida pelo site.',
        'Nome: ' + contact.name,
        'E-mail: ' + contact.email,
        'Telefone: ' + (contact.phone || 'Não informado'),
        '',
        contact.message,
      ].join('\n'),
    })
    if (!result.accepted.some((address: string) => address.toLowerCase() === CONTACT_TO.toLowerCase())) {
      return failure('O servidor de e-mail não aceitou a mensagem. Tente novamente.', 502)
    }
    return Response.json({ ok: true })
  } catch {
    // Do not return SMTP details, credentials or contact data to the visitor or console.
    return failure('Não foi possível enviar a mensagem. Tente novamente mais tarde.', 502)
  }
}
