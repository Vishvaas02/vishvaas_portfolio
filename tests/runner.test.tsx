import { act, fireEvent, render, screen, within } from '@testing-library/react'
import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import Home from '@/app/page'
import { Runner } from '@/components/sections/runner'

beforeEach(() => {
  vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout'] })
})

afterEach(() => {
  vi.useRealTimers()
})

// Each completed check schedules the next one in a React effect.
function finishRun() {
  const pending = screen.getAllByLabelText('Pending')
  for (const _ of pending) act(() => { vi.runOnlyPendingTimers() })
}

it('passes all four checks on the actual homepage', () => {
  render(<Home />)
  const run = screen.getByRole('button', { name: 'Run tests' })
  expect(run).toBeDisabled()
  expect(screen.getByRole('status')).toHaveTextContent('Running')
  finishRun()
  expect(screen.getByRole('status')).toHaveTextContent('4/4')
  expect(screen.queryByLabelText('Failed')).not.toBeInTheDocument()
  expect(run).toBeEnabled()
})

function Fixture({ broken }: { broken?: string }) {
  return <>
    <h1>Portfolio</h1>
    {broken === 'heading' && <h1>Duplicate</h1>}
    <nav><a href={broken === 'target' ? '#missing' : '#contact'}>Contact</a></nav>
    <section id="contact">
      <label htmlFor="name">Name</label>
      <input id="name" required />
      {broken === 'label' && <textarea required />}
    </section>
    <Runner />
  </>
}

it.each([
  ['heading', 'Page has one main heading'],
  ['target', 'Navigation targets exist'],
  ['label', 'Contact fields have labels'],
  ['overflow', 'Layout fits the viewport'],
])('flags only the broken %s check, then reruns against the repaired page', (broken, label) => {
  const width = vi.spyOn(document.documentElement, 'scrollWidth', 'get')
  width.mockReturnValue(window.innerWidth + (broken === 'overflow' ? 1 : 0))
  const { rerender } = render(<Fixture broken={broken} />)
  finishRun()
  expect(screen.getByRole('status')).toHaveTextContent('3/4')
  expect(within(screen.getByText(label)).getByLabelText('Failed')).toBeInTheDocument()

  width.mockReturnValue(window.innerWidth)
  rerender(<Fixture />)
  const run = screen.getByRole('button', { name: 'Run tests' })
  fireEvent.click(run)
  expect(screen.getByRole('status')).toHaveTextContent('0/4')
  expect(run).toBeDisabled()
  finishRun()
  expect(screen.getByRole('status')).toHaveTextContent('4/4')
  expect(run).toBeEnabled()
})
