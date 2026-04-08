// Cache supported timezones for performance
const supportedTimezones = new Set(Intl.supportedValuesOf('timeZone'))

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
