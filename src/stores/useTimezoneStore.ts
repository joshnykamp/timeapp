import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface TimezoneStore {
  cities: string[]
  timeFormat: '12h' | '24h'
  addCity: (city: string) => void
  removeCity: (city: string) => void
  setTimeFormat: (format: '12h' | '24h') => void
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
    }),
    {
      name: 'timezone-viewer-storage',
    }
  )
)
