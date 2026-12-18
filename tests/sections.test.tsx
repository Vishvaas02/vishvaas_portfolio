import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, it } from 'vitest'
import { Experience } from '@/components/sections/experience'
import { Skills } from '@/components/sections/skills'

it.each([
  { filter: 'Testing', headings: ['Test automation', 'API, load & accessibility', 'AI & test management'] },
  { filter: 'DevOps', headings: ['Development & CI/CD', 'AWS cloud services'] },
  { filter: 'Code', headings: ['Languages & databases'] },
])('shows only $filter skills and restores the full list with All', async ({ filter, headings }) => {
  const user = userEvent.setup()
  render(<Skills />)
  const all = screen.getByRole('button', { name: 'All', pressed: true })
  const groups = () => screen.getAllByRole('heading', { level: 3 }).map(h => h.textContent)
  const initial = groups()
  expect(initial).toHaveLength(6)

  const selected = screen.getByRole('button', { name: filter })
  await user.click(selected)
  expect(selected).toHaveAttribute('aria-pressed', 'true')
  expect(all).toHaveAttribute('aria-pressed', 'false')
  expect(groups()).toEqual(headings)

  await user.click(all)
  expect(groups()).toEqual(initial)
  expect(selected).toHaveAttribute('aria-pressed', 'false')
})

it('expands experience entries independently and keeps the current role open by default', async () => {
  const user = userEvent.setup()
  render(<Experience />)
  const current = screen.getByText('Radian Group').closest('details')
  const previous = screen.getByText('Affinity Solutions').closest('details')
  expect(current).toHaveAttribute('open')
  expect(previous).not.toHaveAttribute('open')

  await user.click(screen.getByText('Quality Engineering Intern'))
  expect(previous).toHaveAttribute('open')
  expect(current).toHaveAttribute('open')
  await user.click(screen.getByText('Radian Group'))
  expect(current).not.toHaveAttribute('open')
  expect(previous).toHaveAttribute('open')
})
