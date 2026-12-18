import { fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, it, onTestFinished, vi } from 'vitest'
import { ThemeProvider } from '@/components/theme-provider'
import { Navigation } from '@/components/ui/navigation'

it('closes the menu on Escape and when a section is selected', async () => {
  const user = userEvent.setup()
  render(<Navigation />)
  const menu = screen.getByRole('button', { name: 'Menu', expanded: false })
  expect(menu).toHaveAttribute('aria-controls', screen.getByRole('navigation').id)
  await user.click(menu)
  expect(menu).toHaveAttribute('aria-expanded', 'true')
  await user.keyboard('{Escape}')
  expect(menu).toHaveAttribute('aria-expanded', 'false')
  await user.click(menu)
  await user.click(screen.getByRole('link', { name: 'Skills' }))
  expect(menu).toHaveAttribute('aria-expanded', 'false')
})

it('moves the current location marker as sections scroll past the header', () => {
  render(<main><Navigation /><section id="about" /><section id="skills" /></main>)
  const skills = document.getElementById('skills')!
  const position = vi.spyOn(skills, 'getBoundingClientRect')
  position.mockReturnValue(new DOMRect(0, 600, 800, 400))
  fireEvent.scroll(window)
  expect(screen.getByRole('link', { current: 'location' })).toHaveTextContent('About')
  position.mockReturnValue(new DOMRect(0, 0, 800, 400))
  fireEvent.scroll(window)
  expect(screen.getByRole('link', { current: 'location' })).toHaveTextContent('Skills')
})

it.each([
  ['dark', 'light'],
  ['light', 'dark'],
])('starts in system %s mode and remembers a switch to %s', async (system, choice) => {
  vi.stubGlobal('matchMedia', (query: string) => ({
    matches: query === '(prefers-color-scheme: dark)' && system === 'dark',
    addListener: vi.fn(),
    removeListener: vi.fn(),
  }))
  onTestFinished(() => {
    localStorage.removeItem('theme')
    document.documentElement.classList.remove('light', 'dark')
    document.documentElement.style.colorScheme = ''
  })

  const user = userEvent.setup()
  const app = <ThemeProvider><Navigation /></ThemeProvider>
  const { unmount } = render(app)
  expect(document.documentElement).toHaveClass(system)
  await user.click(screen.getByRole('button', { name: 'Toggle theme' }))
  expect(document.documentElement).toHaveClass(choice)

  unmount()
  document.documentElement.classList.remove(choice)
  render(app)
  expect(document.documentElement).toHaveClass(choice)
})
