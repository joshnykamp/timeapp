import { useState, useEffect } from 'react'
import { useTimezoneStore } from '@/stores/useTimezoneStore'
import { Switch } from '@/components/ui/switch'
import { ClockList } from '@/components/ClockList'

function App() {
  const [now, setNow] = useState(() => Date.now())
  const timeFormat = useTimezoneStore((state) => state.timeFormat)
  const setTimeFormat = useTimezoneStore((state) => state.setTimeFormat)

  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(id)
  }, [])

  return (
    <div className="min-h-screen flex flex-col">
      <header className="bg-blue-600 text-white p-6">
        <div className="flex items-center justify-between max-w-2xl mx-auto w-full">
          <h1 className="text-2xl font-semibold">Team Timezone Viewer</h1>
          <div className="flex items-center gap-2">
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
          <ClockList now={now} />
        </div>
      </main>

      <footer className="bg-gray-100 p-4 text-center text-gray-600">
        <p className="text-sm">&copy; 2026 Team Timezone Viewer</p>
      </footer>
    </div>
  )
}

export default App
