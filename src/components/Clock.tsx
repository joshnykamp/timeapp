import { DateTime } from 'luxon'
import { X } from 'lucide-react'
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
} from '@/components/ui/card'
import { formatCityName, isDaytime } from '@/lib/timezones'
import { cn } from '@/lib/utils'

interface ClockProps {
  zone: string
  now: number
  timeFormat: '12h' | '24h'
  onRemove: () => void
}

export function Clock({ zone, now, timeFormat, onRemove }: ClockProps) {
  // Create DateTime object in the target timezone
  const dt = DateTime.fromMillis(now).setZone(zone)

  // Format time based on user's preference
  const formattedTime =
    timeFormat === '12h'
      ? dt.toLocaleString(DateTime.TIME_SIMPLE)
      : dt.toLocaleString(DateTime.TIME_24_SIMPLE)

  // Check if we need to show the date (when city's day differs from user's local day)
  const localDate = DateTime.fromMillis(now).toISODate()
  const cityDate = dt.toISODate()
  const showDate = localDate !== cityDate
  const formattedDate = dt.toLocaleString(DateTime.DATE_MED)

  return (
    <Card className={cn(
      "relative transition-colors duration-300",
      isDaytime(dt)
        ? "bg-amber-50 dark:bg-amber-950/20"
        : "bg-slate-900/10 dark:bg-slate-800/30"
    )}>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
        <CardTitle className="text-base font-semibold">
          {formatCityName(zone)}
        </CardTitle>
        <button
          onClick={onRemove}
          className="size-11 flex items-center justify-center rounded-md hover:bg-muted transition-colors duration-200"
          aria-label={`Remove ${formatCityName(zone)}`}
        >
          <X className="h-4 w-4 text-muted-foreground" />
        </button>
      </CardHeader>
      <CardContent>
        <p className="text-[28px] font-semibold leading-tight">
          {formattedTime}
        </p>
        {showDate && (
          <p className="text-sm text-muted-foreground mt-1">{formattedDate}</p>
        )}
      </CardContent>
    </Card>
  )
}
