import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface TimezoneStore {
  cities: string[]
  timeFormat: '12h' | '24h'
  meetingTime: string | null
  cityGroups: Record<string, { name: string; cities: string[] }>
  activeGroup: string
  theme: 'light' | 'dark' | 'system'
  addCity: (city: string) => void
  removeCity: (city: string) => void
  setTimeFormat: (format: '12h' | '24h') => void
  setMeetingTime: (time: string | null) => void
  setCities: (cities: string[]) => void
  createGroup: (name: string, cities: string[]) => string
  updateGroup: (id: string, name: string, cities: string[]) => void
  deleteGroup: (id: string) => void
  switchGroup: (id: string) => void
  setTheme: (theme: 'light' | 'dark' | 'system') => void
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
      cityGroups: {},
      activeGroup: 'default',
      theme: 'system',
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
      createGroup: (name, cities) => {
        const id = `group-${Date.now()}`
        set((state) => ({
          cityGroups: { ...state.cityGroups, [id]: { name, cities } },
        }))
        return id
      },
      updateGroup: (id, name, cities) =>
        set((state) => ({
          cityGroups: { ...state.cityGroups, [id]: { name, cities } },
        })),
      deleteGroup: (id) =>
        set((state) => {
          const { [id]: _, ...rest } = state.cityGroups
          return {
            cityGroups: rest,
            activeGroup: state.activeGroup === id ? 'default' : state.activeGroup,
          }
        }),
      switchGroup: (id) =>
        set((state) => {
          if (id === 'default') {
            return { activeGroup: 'default' }
          }
          const group = state.cityGroups[id]
          return group ? { activeGroup: id, cities: [...group.cities] } : {}
        }),
      setTheme: (theme) => set({ theme }),
    }),
    {
      name: 'timezone-viewer-storage',
      partialize: (state) => ({
        cities: state.cities,
        timeFormat: state.timeFormat,
        cityGroups: state.cityGroups,
        activeGroup: state.activeGroup,
        theme: state.theme,
      }),
    }
  )
)
