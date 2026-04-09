import { useEffect } from 'react'
import { useTimezoneStore } from '@/stores/useTimezoneStore'
import { timeToMinutes, minutesToTime } from '@/lib/timezones'
import { TimeInput } from './TimeInput'
import { TimelineSlider } from './TimelineSlider'

export function MeetingPlanner() {
  const meetingTime = useTimezoneStore((state) => state.meetingTime)
  const setMeetingTime = useTimezoneStore((state) => state.setMeetingTime)

  // Initialize meetingTime to 09:00 on mount if not set
  useEffect(() => {
    if (meetingTime === null) {
      setMeetingTime('09:00')
    }
  }, [meetingTime, setMeetingTime])

  // Don't render until meetingTime is initialized
  if (meetingTime === null) {
    return null
  }

  const handleTimeInputChange = (time: string) => {
    setMeetingTime(time)
  }

  const handleSliderChange = (minutes: number) => {
    setMeetingTime(minutesToTime(minutes))
  }

  const sliderValue = timeToMinutes(meetingTime)

  return (
    <div className="space-y-6 mb-6 p-6 bg-muted/50 rounded-lg">
      <TimeInput value={meetingTime} onChange={handleTimeInputChange} />
      <TimelineSlider value={sliderValue} onChange={handleSliderChange} />
    </div>
  )
}
