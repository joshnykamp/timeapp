import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface TimezoneStore {
  cities: string[]
  timeFormat: '12h' | '24h'
  meetingTime: string | null
  addCity: (city: string) => void
  removeCity: (city: string) => void
  setTimeFormat: (format: '12h' | '24h') => void
  setMeetingTime: (time: string | null) => void
  setCities: (cities: string[]) => void
}

export const useTimezoneStore = create<TimezoneStore>()(
  persist(
    (set) => ({
      cities: [
        'Europe/Dublin',
        'America/Los_Angeles',
        'America/Moncton',
        'America/Denver',
        'America/Montevideo',
        'America/New_York',
      ],
      timeFormat: '12h',
      meetingTime: null,
      addCity: (city) =>
        set((state) => ({
          cities: state.cities.includes(city)
            ? state.cities
            : [...state.cities, city],
        })),
      removeCity: (city) =>
        set((state) => ({
          cities: state.cities.filter((c) => c !== city),
        })),
      setTimeFormat: (format) => set({ timeFormat: format }),
      setMeetingTime: (time) => set({ meetingTime: time }),
      setCities: (cities) => set({ cities }),
    }),
    {
      name: 'timezone-viewer-storage',
      partialize: (state) => ({
        cities: state.cities,
        timeFormat: state.timeFormat,
      }),
    }
  )
)
