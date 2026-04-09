import { useState, useEffect } from 'react'
import { useTimezoneStore } from '@/stores/useTimezoneStore'
import { parseTimeInput } from '@/lib/timezones'
import { Switch } from '@/components/ui/switch'
import { ClockList } from '@/components/ClockList'
import { MeetingPlanner } from '@/components/MeetingPlanner'
import { ModeToggle } from '@/components/ModeToggle'
import { CityGroupSwitcher } from '@/components/CityGroupSwitcher'

function App() {
  const [now, setNow] = useState(() => Date.now())
  const [mode, setMode] = useState<'current' | 'meeting'>('current')
  const timeFormat = useTimezoneStore((state) => state.timeFormat)
  const setTimeFormat = useTimezoneStore((state) => state.setTimeFormat)
  const meetingTime = useTimezoneStore((state) => state.meetingTime)
  const setMeetingTime = useTimezoneStore((state) => state.setMeetingTime)

  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(id)
  }, [])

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

  return (
    <div className="min-h-screen flex flex-col">
      <header className="bg-blue-600 text-white p-6">
        <div className="flex items-center justify-between max-w-2xl mx-auto w-full">
          <h1 className="text-2xl font-semibold">Team Timezone Viewer</h1>
          <div className="flex items-center gap-3">
            <ModeToggle mode={mode} onToggle={handleModeToggle} />
            <CityGroupSwitcher />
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
          {mode === 'meeting' && <MeetingPlanner />}
          <ClockList now={now} meetingTimestamp={meetingTimestamp} />
        </div>
      </main>

      <footer className="bg-gray-100 p-4 text-center text-gray-600">
        <p className="text-sm">&copy; 2026 Team Timezone Viewer</p>
      </footer>
    </div>
  )
}

export default App
