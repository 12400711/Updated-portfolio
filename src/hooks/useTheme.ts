import { useState } from 'react'
export type Theme = 'dark' | 'light'
export function useTheme() {
  const [theme, setTheme] = useState<Theme>(() => (typeof document !== 'undefined' && document.documentElement.dataset.theme === 'light' ? 'light' : 'dark'))
  const toggle = () => {
    const next: Theme = theme === 'dark' ? 'light' : 'dark'
    const root = document.documentElement
    root.classList.add('theme-transition'); root.dataset.theme = next; setTheme(next)
    try { localStorage.setItem('theme', next) } catch { /* storage unavailable */ }
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', next === 'dark' ? '#080B0B' : '#F4F7F6')
    window.setTimeout(() => root.classList.remove('theme-transition'), 400)
  }
  return { theme, toggle }
}
