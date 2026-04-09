import { useState, useEffect } from 'react'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { useTimezoneStore } from '@/stores/useTimezoneStore'
import { formatCityName } from '@/lib/timezones'
import { X } from 'lucide-react'

interface CityGroupManagerProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  editGroupId?: string | null
}

export function CityGroupManager({
  open,
  onOpenChange,
  editGroupId,
}: CityGroupManagerProps) {
  const { cityGroups, createGroup, updateGroup, deleteGroup, switchGroup } =
    useTimezoneStore()
  const [groupName, setGroupName] = useState('')
  const [selectedCities, setSelectedCities] = useState<string[]>([])
  const [searchQuery, setSearchQuery] = useState('')

  // Load edit group data when editing
  useEffect(() => {
    if (open && editGroupId && cityGroups[editGroupId]) {
      const group = cityGroups[editGroupId]
      setGroupName(group.name)
      setSelectedCities(group.cities)
    } else if (open) {
      setGroupName('')
      setSelectedCities([])
    }
  }, [open, editGroupId, cityGroups])

  const availableTimezones = Intl.supportedValuesOf('timeZone')
  const filteredTimezones = searchQuery
    ? availableTimezones.filter(
        (zone) =>
          formatCityName(zone).toLowerCase().includes(searchQuery.toLowerCase()) ||
          zone.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : availableTimezones

  const handleSave = () => {
    if (!groupName.trim() || selectedCities.length === 0) return

    if (editGroupId) {
      updateGroup(editGroupId, groupName, selectedCities)
    } else {
      const id = createGroup(groupName, selectedCities)
      // Auto-switch to newly created group
      switchGroup(id)
    }
    onOpenChange(false)
  }

  const handleDelete = () => {
    if (editGroupId && confirm('Delete this group?')) {
      deleteGroup(editGroupId)
      onOpenChange(false)
    }
  }

  const toggleCity = (zone: string) => {
    setSelectedCities((prev) =>
      prev.includes(zone) ? prev.filter((c) => c !== zone) : [...prev, zone]
    )
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>
            {editGroupId ? 'Edit City Group' : 'Create City Group'}
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4 py-4">
          <div className="space-y-2">
            <Label htmlFor="group-name">Group name</Label>
            <Input
              id="group-name"
              placeholder="Engineering Team"
              value={groupName}
              onChange={(e) => setGroupName(e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <Label>Selected cities ({selectedCities.length})</Label>
            {selectedCities.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-2">
                {selectedCities.map((zone) => (
                  <div
                    key={zone}
                    className="flex items-center gap-1 bg-blue-100 text-blue-900 px-2 py-1 rounded text-sm"
                  >
                    {formatCityName(zone)}
                    <button
                      onClick={() => toggleCity(zone)}
                      className="hover:bg-blue-200 rounded"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </div>
                ))}
              </div>
            )}

            <Input
              placeholder="Search cities..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />

            <div className="border rounded-md max-h-[200px] overflow-y-auto">
              {filteredTimezones.slice(0, 50).map((zone) => {
                const isSelected = selectedCities.includes(zone)
                return (
                  <button
                    key={zone}
                    onClick={() => toggleCity(zone)}
                    className={`w-full text-left px-3 py-2 hover:bg-gray-100 flex items-center gap-2 ${
                      isSelected ? 'bg-blue-50' : ''
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={isSelected}
                      onChange={() => {}}
                      className="pointer-events-none"
                    />
                    {formatCityName(zone)}
                  </button>
                )
              })}
            </div>
          </div>
        </div>

        <div className="flex justify-between">
          <div>
            {editGroupId && (
              <Button variant="destructive" onClick={handleDelete}>
                Delete
              </Button>
            )}
          </div>
          <div className="flex gap-2">
            <Button variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button
              onClick={handleSave}
              disabled={!groupName.trim() || selectedCities.length === 0}
            >
              Save Group
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
