import { useState } from 'react'
import { Input } from '@/components/ui/input'
import { parseTimeInput } from '@/lib/timezones'

interface TimeInputProps {
  value: string
  onChange: (time: string) => void
}

export function TimeInput({ value, onChange }: TimeInputProps) {
  const [inputValue, setInputValue] = useState(value)
  const [error, setError] = useState<string | null>(null)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value
    setInputValue(newValue)

    if (newValue.trim() === '') {
      setError(null)
      return
    }

    const parsed = parseTimeInput(newValue)
    if (parsed) {
      const formattedTime = parsed.toFormat('HH:mm')
      onChange(formattedTime)
      setError(null)
    } else {
      setError('Invalid time format. Try 3pm or 15:00')
    }
  }

  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center gap-3">
        <label htmlFor="meeting-time" className="text-sm font-medium whitespace-nowrap">
          Meeting time:
        </label>
        <Input
          id="meeting-time"
          type="text"
          value={inputValue}
          onChange={handleChange}
          placeholder="Enter time (e.g., 3pm, 15:00)"
          className="flex-1"
        />
      </div>
      {error && (
        <p className="text-sm text-red-500 ml-[110px]">{error}</p>
      )}
    </div>
  )
}
