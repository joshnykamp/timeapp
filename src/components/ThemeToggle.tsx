import { useState, useEffect } from 'react'
import { Sun, Moon, Monitor } from 'lucide-react'
import { useTheme } from 'next-themes'
import { Button } from '@/components/ui/button'

export function ThemeToggle() {
  const [mounted, setMounted] = useState(false)
  const { theme, setTheme } = useTheme()

  useEffect(() => {
    setMounted(true)
  }, [])

  const handleCycleTheme = () => {
    if (theme === 'light') {
      setTheme('dark')
    } else if (theme === 'dark') {
      setTheme('system')
    } else {
      setTheme('light')
    }
  }

  // Prevent hydration mismatch
  if (!mounted) {
    return <div className="size-11" />
  }

  const Icon = theme === 'light' ? Sun : theme === 'dark' ? Moon : Monitor

  return (
    <Button
      onClick={handleCycleTheme}
      variant="secondary"
      size="icon"
      className="bg-white/20 hover:bg-white/30 text-white border-0 size-11"
      aria-label={`Current theme: ${theme}. Click to cycle themes.`}
    >
      <Icon className="h-5 w-5" />
    </Button>
  )
}
