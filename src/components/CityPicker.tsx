import { useState, useMemo } from 'react'
import { useTimezoneStore } from '@/stores/useTimezoneStore'
import { formatCityName } from '@/lib/timezones'
import {
  Combobox,
  ComboboxInput,
  ComboboxContent,
  ComboboxList,
  ComboboxItem,
  ComboboxEmpty,
} from '@/components/ui/combobox'

export function CityPicker() {
  const [searchValue, setSearchValue] = useState('')
  const [selectedValue, setSelectedValue] = useState<string | null>(null)
  const cities = useTimezoneStore((state) => state.cities)
  const addCity = useTimezoneStore((state) => state.addCity)

  // Get all supported timezones
  const ALL_TIMEZONES = useMemo(
    () => Intl.supportedValuesOf('timeZone'),
    []
  )

  // Filter out already-added cities and apply search
  const availableTimezones = useMemo(() => {
    const filtered = ALL_TIMEZONES.filter((zone) => !cities.includes(zone))

    if (!searchValue) {
      return filtered.slice(0, 100) // Limit initial display for performance
    }

    const search = searchValue.toLowerCase()
    return filtered
      .filter((zone) => {
        const cityName = formatCityName(zone).toLowerCase()
        const zoneName = zone.toLowerCase()
        return cityName.includes(search) || zoneName.includes(search)
      })
      .slice(0, 100) // Limit search results
  }, [ALL_TIMEZONES, cities, searchValue])

  // Map to options with label
  const options = useMemo(
    () =>
      availableTimezones.map((zone) => ({
        value: zone,
        label: formatCityName(zone),
      })),
    [availableTimezones]
  )

  const handleValueChange = (value: string | null) => {
    setSelectedValue(value)
    if (value) {
      addCity(value)
      // Reset after selection
      setSelectedValue(null)
      setSearchValue('')
    }
  }

  return (
    <Combobox
      value={selectedValue}
      onValueChange={handleValueChange}
      items={options}
      inputValue={searchValue}
      onInputValueChange={setSearchValue}
    >
      <ComboboxInput placeholder="Search cities..." showClear />
      <ComboboxContent>
        <ComboboxList>
          <ComboboxEmpty>No cities found</ComboboxEmpty>
          {options.map((option) => (
            <ComboboxItem key={option.value} value={option.value}>
              {option.label}
            </ComboboxItem>
          ))}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  )
}
