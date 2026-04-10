import { useState, useEffect } from 'react'
import { useTheme } from 'next-themes'
import { useTimezoneStore } from '@/stores/useTimezoneStore'
import { parseTimeInput } from '@/lib/timezones'
import { encodeUrlState, decodeUrlState } from '@/lib/urlState'
import { Switch } from '@/components/ui/switch'
import { Button } from '@/components/ui/button'
import { ClockList } from '@/components/ClockList'
import { MeetingPlanner } from '@/components/MeetingPlanner'
import { ModeToggle } from '@/components/ModeToggle'
import { CityGroupSwitcher } from '@/components/CityGroupSwitcher'
import { SharedViewBanner } from '@/components/SharedViewBanner'
import { ThemeToggle } from '@/components/ThemeToggle'

function App() {
  const [now, setNow] = useState(() => Date.now())
  const [mode, setMode] = useState<'current' | 'meeting'>('current')
  const [isSharedView, setIsSharedView] = useState(false)
  const cities = useTimezoneStore((state) => state.cities)
  const setCities = useTimezoneStore((state) => state.setCities)
  const timeFormat = useTimezoneStore((state) => state.timeFormat)
  const setTimeFormat = useTimezoneStore((state) => state.setTimeFormat)
  const meetingTime = useTimezoneStore((state) => state.meetingTime)
  const setMeetingTime = useTimezoneStore((state) => state.setMeetingTime)
  const { resolvedTheme } = useTheme()
  const setTheme = useTimezoneStore((state) => state.setTheme)

  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(id)
  }, [])

  // Load shared URL state after hydration
  useEffect(() => {
    const unsub = useTimezoneStore.persist.onFinishHydration(() => {
      const { cities: sharedCities, meetingTime: sharedTime } = decodeUrlState(window.location.search)
      if (sharedCities.length > 0) {
        setCities(sharedCities)
        setIsSharedView(true)
        if (sharedTime) {
          setMeetingTime(sharedTime)
          setMode('meeting')
        }
      }
    })
    // Also check if already hydrated
    if (useTimezoneStore.persist.hasHydrated()) {
      const { cities: sharedCities, meetingTime: sharedTime } = decodeUrlState(window.location.search)
      if (sharedCities.length > 0) {
        setCities(sharedCities)
        setIsSharedView(true)
        if (sharedTime) {
          setMeetingTime(sharedTime)
          setMode('meeting')
        }
      }
    }
    return unsub
  }, [])

  // Sync next-themes resolved theme to Zustand after hydration
  useEffect(() => {
    if (resolvedTheme) {
      setTheme(resolvedTheme as 'light' | 'dark' | 'system')
    }
  }, [resolvedTheme, setTheme])

  // Clear meeting time when switching back to current mode
  const handleModeToggle = () => {
    const newMode = mode === 'current' ? 'meeting' : 'current'
    if (newMode === 'current') {
      setMeetingTime(null)
    }
    setMode(newMode)
  }

  // Calculate meeting timestamp for clock display
  const meetingTimestamp = mode === 'meeting' && meetingTime
    ? parseTimeInput(meetingTime)?.toMillis() ?? null
    : null

  const handleShare = () => {
    const queryString = encodeUrlState(
      cities,
      mode === 'meeting' ? meetingTime : null
    )
    const url = `${window.location.origin}${window.location.pathname}${queryString ? '?' + queryString : ''}`
    navigator.clipboard.writeText(url)
  }

  return (
    <div className="min-h-screen flex flex-col">
      <header className="bg-gray-900 dark:bg-gray-800 text-white p-6">
        <div className="flex items-center justify-between max-w-2xl mx-auto w-full">
          <h1 className="text-2xl font-semibold">Team Timezone Viewer</h1>
          <div className="flex items-center gap-3">
            <ModeToggle mode={mode} onToggle={handleModeToggle} />
            <CityGroupSwitcher />
            <ThemeToggle />
            <Button
              variant="ghost"
              size="sm"
              className="text-white hover:bg-white/20"
              onClick={handleShare}
            >
              Share
            </Button>
            <span className="text-sm">12h</span>
            <Switch
              checked={timeFormat === '24h'}
              onCheckedChange={(checked) =>
                setTimeFormat(checked ? '24h' : '12h')
              }
            />
            <span className="text-sm">24h</span>
          </div>
        </div>
      </header>

      <main className="flex-1 p-4">
        <div className="max-w-2xl mx-auto w-full">
          {isSharedView && (
            <SharedViewBanner
              onSaveAsDefault={() => {
                setIsSharedView(false)
                window.history.replaceState({}, '', window.location.pathname)
              }}
              onDismiss={() => setIsSharedView(false)}
            />
          )}
          {mode === 'meeting' && <MeetingPlanner />}
          <ClockList now={now} meetingTimestamp={meetingTimestamp} />
        </div>
      </main>

      <footer className="bg-muted p-4 text-center text-muted-foreground">
        <p className="text-sm">&copy; 2026 Team Timezone Viewer</p>
      </footer>
    </div>
  )
}

export default App
