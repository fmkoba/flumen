import { test, mock, before, after } from 'node:test'
import assert from 'node:assert/strict'
import nodemailer from 'nodemailer'
import { POST } from '../src/app/api/contact/route.ts'

const origin = 'https://example.test'
const data = { name: 'Pessoa Teste', email: 'visitor@example.test', phone: '', message: 'Orçamento de teste', website: '' }
const keys = ['CONTACT_ENABLED', 'CONTACT_ALLOWED_ORIGIN', 'TITAN_SMTP_USER', 'TITAN_SMTP_PASSWORD', 'CONTACT_TO']
const previous = Object.fromEntries(keys.map(key => [key, process.env[key]]))
const request = (payload = data, headers = { origin, 'content-type': 'application/json' }) =>
  new Request(origin + '/api/contact', { method: 'POST', headers, body: JSON.stringify(payload) })
let sent = []
let mode = 'accepted'

before(() => {
  Object.assign(process.env, {
    CONTACT_ENABLED: 'true', CONTACT_ALLOWED_ORIGIN: origin,
    TITAN_SMTP_USER: 'sender@example.test', TITAN_SMTP_PASSWORD: 'fake-test-password',
    CONTACT_TO: 'office@example.test',
  })
  mock.method(nodemailer, 'createTransport', options => {
    assert.equal(options.host, 'smtp.titan.email')
    assert.equal(options.port, 465)
    assert.equal(options.secure, true)
    return {
      sendMail: async message => {
        sent.push(message)
        if (mode === 'error') throw new Error('Sensitive SMTP details')
        return { accepted: mode === 'accepted' ? ['office@example.test'] : [] }
      },
    }
  })
})

after(() => {
  mock.restoreAll()
  for (const key of keys) {
    if (previous[key] === undefined) delete process.env[key]
    else process.env[key] = previous[key]
  }
})

test('disabled or missing configuration never sends', async () => {
  process.env.CONTACT_ENABLED = 'false'
  const response = await POST(request())
  assert.equal(response.status, 503)
  assert.equal(sent.length, 0)
  process.env.CONTACT_ENABLED = 'true'
})

test('rejects cross-origin, wrong content type and invalid contact data', async () => {
  assert.equal((await POST(request(data, { origin: 'https://other.test', 'content-type': 'application/json' }))).status, 403)
  assert.equal((await POST(request(data, { origin, 'content-type': 'text/plain' }))).status, 415)
  for (const body of [null, { ...data, website: 'spam' }, { ...data, email: 'a@example.test\r\nBcc:x@y.com' }, { ...data, message: ' '.repeat(9) }, { ...data, message: 'x'.repeat(20_000) }]) {
    assert.equal((await POST(request(body))).status, 400)
  }
  assert.equal(sent.length, 0)
})

test('uses authenticated sender and fixed recipient, reports acceptance only', async () => {
  const response = await POST(request({ ...data, to: 'attacker@example.test' }))
  assert.equal(response.status, 200)
  assert.deepEqual(await response.json(), { ok: true })
  assert.equal(sent[0].from.address, 'sender@example.test')
  assert.equal(sent[0].to.address, 'office@example.test')
  assert.equal(sent[0].replyTo.address, data.email)
  assert.ok(sent[0].text.includes(data.message))
})

test('rejection or SMTP exception returns failure and does not leak details', async () => {
  mode = 'rejected'
  assert.equal((await POST(request())).status, 502)
  mode = 'error'
  const response = await POST(request())
  assert.equal(response.status, 502)
  const body = await response.json()
  assert.equal(body.ok, false)
  assert.ok(!JSON.stringify(body).includes('Sensitive SMTP details'))
})

test('per-instance attempt limit blocks excess requests', async () => {
  mode = 'accepted'
  assert.equal((await POST(request())).status, 200)
  assert.equal((await POST(request())).status, 200)
  const response = await POST(request())
  assert.equal(response.status, 429)
  assert.equal(response.headers.get('Retry-After'), '60')
  assert.equal(sent.length, 5)
})
