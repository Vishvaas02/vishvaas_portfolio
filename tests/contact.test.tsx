import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, expect, it, vi } from 'vitest'
import { Contact } from '@/components/sections/contact'

const request = vi.fn<typeof fetch>()

beforeEach(() => {
  request.mockReset()
  vi.stubGlobal('fetch', request)
})

function setup() {
  render(<Contact />)
  return {
    user: userEvent.setup(),
    name: screen.getByRole('textbox', { name: 'Name' }),
    email: screen.getByRole('textbox', { name: 'Email' }),
    message: screen.getByRole('textbox', { name: 'Message' }),
    send: screen.getByRole('button', { name: 'Send Message' }),
  }
}

async function fillForm() {
  const form = setup()
  await form.user.type(form.name, 'Sam Lee')
  await form.user.type(form.email, 'sam+qa@example.com')
  await form.user.type(form.message, 'QA & CI/CD?')
  return form
}

it('blocks missing fields and malformed email addresses before submitting', async () => {
  const { user, send, name, email, message } = setup()
  await user.click(send)
  for (const field of [name, email, message]) expect(field).toBeInvalid()

  await user.type(name, 'Sam')
  await user.type(message, 'Hello')
  await user.type(email, 'invalid')
  await user.click(send)
  expect(email).toBeInvalid()
  expect(request).not.toHaveBeenCalled()
})

it('encodes the Netlify payload, prevents repeat clicks, and clears only after success', async () => {
  let complete!: (value: Response) => void
  request.mockReturnValueOnce(new Promise(resolve => { complete = resolve }))
  const { user, send, name, email, message } = await fillForm()
  await user.click(send)
  expect(send).toBeDisabled()
  expect(message).toHaveValue('QA & CI/CD?')
  await user.click(send)
  expect(request).toHaveBeenCalledTimes(1)

  const [url, options] = request.mock.calls[0]
  expect(url).toBe('/')
  expect(options).toMatchObject({
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
  })
  expect(Object.fromEntries(new URLSearchParams(String(options?.body)))).toEqual({
    'form-name': 'contact',
    name: 'Sam Lee',
    email: 'sam+qa@example.com',
    message: 'QA & CI/CD?',
  })

  complete(new Response(null, { status: 200 }))
  expect(await screen.findByText(/message sent successfully/i)).toBeVisible()
  for (const field of [name, email, message]) expect(field).toHaveValue('')
  expect(send).toBeEnabled()
})

it.each(['server', 'network'])('preserves input after a %s error and allows a retry', async failure => {
  vi.spyOn(console, 'error').mockImplementation(() => {})
  if (failure === 'server') request.mockResolvedValueOnce(new Response(null, { status: 500 }))
  else request.mockRejectedValueOnce(new TypeError('Offline'))

  const { user, send, name, email, message } = await fillForm()
  await user.click(send)
  expect(await screen.findByText(/failed to send/i)).toBeVisible()
  expect(name).toHaveValue('Sam Lee')
  expect(email).toHaveValue('sam+qa@example.com')
  expect(message).toHaveValue('QA & CI/CD?')
  expect(send).toBeEnabled()

  request.mockResolvedValueOnce(new Response(null, { status: 200 }))
  await user.click(send)
  expect(await screen.findByText(/message sent successfully/i)).toBeVisible()
  expect(screen.queryByText(/failed to send/i)).not.toBeInTheDocument()
})
