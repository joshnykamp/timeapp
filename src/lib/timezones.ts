import { DateTime } from 'luxon'

// Cache supported timezones for performance
const supportedTimezones = new Set(Intl.supportedValuesOf('timeZone'))

const USER_TIMEZONE = 'Europe/Dublin'

/**
 * Extracts city name from IANA timezone ID by taking the last segment
 * and replacing underscores with spaces.
 *
 * @example
 * formatCityName('America/New_York') // => 'New York'
 * formatCityName('America/Argentina/Buenos_Aires') // => 'Buenos Aires'
 * formatCityName('Europe/Dublin') // => 'Dublin'
 */
export function formatCityName(zone: string): string {
  const segments = zone.split('/')
  const lastSegment = segments[segments.length - 1]
  return lastSegment.replace(/_/g, ' ')
}

/**
 * Checks if a timezone string is a valid IANA timezone identifier.
 *
 * @param zone - The timezone identifier to validate
 * @returns true if the timezone is supported by the browser
 */
export function isValidTimezone(zone: string): boolean {
  return supportedTimezones.has(zone)
}

/**
 * Parses flexible time input strings into DateTime objects.
 * Supports formats like: "3pm", "15:00", "3:30 PM", "3 PM"
 *
 * @param input - The time string to parse
 * @returns DateTime object in user's timezone, or null if invalid
 */
export function parseTimeInput(input: string): DateTime | null {
  const normalizedInput = input.trim()
  const today = DateTime.now().setZone(USER_TIMEZONE)
  const formats = ['h:mm a', 'ha', 'H:mm', 'HH:mm', 'h a']
  for (const format of formats) {
    const parsed = DateTime.fromFormat(normalizedInput, format, { zone: USER_TIMEZONE })
    if (parsed.isValid) {
      return today.set({ hour: parsed.hour, minute: parsed.minute, second: 0, millisecond: 0 })
    }
  }
  return null
}

/**
 * Determines if a given DateTime is during daytime hours.
 * Daytime is defined as 6am-6pm local time.
 *
 * @param dt - The DateTime to check
 * @returns true if hour is between 6 and 18 (exclusive)
 */
export function isDaytime(dt: DateTime): boolean {
  const hour = dt.hour
  return hour >= 6 && hour < 18
}

/**
 * Converts HH:mm time string to minutes since midnight.
 *
 * @param time - Time in HH:mm format
 * @returns Minutes since midnight (0-1439)
 */
export function timeToMinutes(time: string): number {
  const [hours, minutes] = time.split(':').map(Number)
  return hours * 60 + minutes
}

/**
 * Converts minutes since midnight to HH:mm time string.
 *
 * @param minutes - Minutes since midnight (0-1439)
 * @returns Time in HH:mm format
 */
export function minutesToTime(minutes: number): string {
  const hours = Math.floor(minutes / 60)
  const mins = minutes % 60
  return `${hours.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}`
}
