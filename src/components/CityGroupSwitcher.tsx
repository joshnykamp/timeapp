import { useState } from 'react'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { useTimezoneStore } from '@/stores/useTimezoneStore'
import { CityGroupManager } from './CityGroupManager'

export function CityGroupSwitcher() {
  const { cityGroups, activeGroup, switchGroup } = useTimezoneStore()
  const [managerOpen, setManagerOpen] = useState(false)

  const activeGroupName =
    activeGroup === 'default'
      ? 'Default'
      : cityGroups[activeGroup]?.name || 'Default'

  return (
    <>
      <Select
        value={activeGroup}
        onValueChange={(value) => {
          if (!value) return
          if (value === 'manage') {
            setManagerOpen(true)
          } else {
            switchGroup(value)
          }
        }}
      >
        <SelectTrigger className="w-[160px] bg-white/20 text-white border-white/30 hover:bg-white/30">
          <SelectValue>
            {activeGroupName}
          </SelectValue>
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="default">Default</SelectItem>
          {Object.entries(cityGroups).map(([id, group]) => (
            <SelectItem key={id} value={id}>
              {group.name}
            </SelectItem>
          ))}
          {Object.keys(cityGroups).length > 0 && (
            <div className="border-t my-1" />
          )}
          <SelectItem value="manage">Manage Groups...</SelectItem>
        </SelectContent>
      </Select>

      <CityGroupManager
        open={managerOpen}
        onOpenChange={setManagerOpen}
      />
    </>
  )
}
