import { isValidTimezone } from './timezones'

export interface UrlState {
  cities: string[]
  meetingTime: string | null
}

export function encodeUrlState(cities: string[], meetingTime: string | null): string {
  const params = new URLSearchParams()
  if (cities.length > 0) {
    params.set('cities', cities.join(','))
  }
  if (meetingTime) {
    params.set('time', meetingTime)
  }
  return params.toString()
}

export function decodeUrlState(search: string): UrlState {
  const params = new URLSearchParams(search)
  const citiesParam = params.get('cities')
  const cities = citiesParam
    ? citiesParam.split(',').filter(isValidTimezone)
    : []
  const meetingTime = params.get('time')  // HH:mm or null
  return { cities, meetingTime }
}
