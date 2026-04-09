import { Slider } from '@/components/ui/slider'
import { minutesToTime } from '@/lib/timezones'

interface TimelineSliderProps {
  value: number
  onChange: (minutes: number) => void
}

export function TimelineSlider({ value, onChange }: TimelineSliderProps) {
  const handleChange = (newValue: number | readonly number[]) => {
    const valueArray = Array.isArray(newValue) ? newValue : [newValue]
    onChange(valueArray[0])
  }

  const displayTime = minutesToTime(value)

  return (
    <div className="space-y-4">
      <Slider
        value={[value]}
        onValueChange={handleChange}
        min={0}
        max={1410}
        step={30}
        className="w-full"
      />

      {/* Day/night gradient bar */}
      <div className="relative h-2 mt-2 rounded-full overflow-hidden">
        <div className="absolute inset-0 flex">
          <div className="w-1/4 bg-slate-700/20" />
          <div className="w-1/2 bg-amber-200/40" />
          <div className="w-1/4 bg-slate-700/20" />
        </div>
      </div>

      {/* Hour markers */}
      <div className="flex justify-between text-xs text-muted-foreground px-1">
        <span>12am</span>
        <span>6am</span>
        <span>12pm</span>
        <span>6pm</span>
        <span>12am</span>
      </div>

      {/* Current time display */}
      <div className="text-center">
        <span className="text-lg font-semibold">{displayTime}</span>
      </div>
    </div>
  )
}
