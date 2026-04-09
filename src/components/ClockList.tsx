import { useTimezoneStore } from '@/stores/useTimezoneStore'
import { Clock } from './Clock'
import { CityPicker } from './CityPicker'

interface ClockListProps {
  now: number
  meetingTimestamp?: number | null
}

export function ClockList({ now, meetingTimestamp }: ClockListProps) {
  const cities = useTimezoneStore((state) => state.cities)
  const timeFormat = useTimezoneStore((state) => state.timeFormat)
  const removeCity = useTimezoneStore((state) => state.removeCity)

  // Empty state
  if (cities.length === 0) {
    return (
      <>
        <div className="mb-4">
          <CityPicker />
        </div>
        <div className="flex flex-col items-center justify-center py-16 text-center">
          <p className="text-lg font-medium text-foreground mb-2">
            Add a city to get started
          </p>
          <p className="text-sm text-muted-foreground">
            Select cities to track time across your team's locations.
          </p>
        </div>
      </>
    )
  }

  // Non-empty: render clock cards
  return (
    <>
      <div className="mb-4">
        <CityPicker />
      </div>
      <div className="space-y-4">
        {cities.map((zone) => (
          <Clock
            key={zone}
            zone={zone}
            now={meetingTimestamp ?? now}
            timeFormat={timeFormat}
            onRemove={() => removeCity(zone)}
          />
        ))}
      </div>
    </>
  )
}
