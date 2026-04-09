import { Button } from '@/components/ui/button'
import { X } from 'lucide-react'

interface SharedViewBannerProps {
  onSaveAsDefault: () => void
  onDismiss: () => void
}

export function SharedViewBanner({ onSaveAsDefault, onDismiss }: SharedViewBannerProps) {
  return (
    <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 mb-4 flex items-center justify-between">
      <span className="text-sm text-blue-900">Viewing shared timezone setup</span>
      <div className="flex items-center gap-2">
        <Button variant="default" size="sm" onClick={onSaveAsDefault}>
          Save as my default
        </Button>
        <button
          onClick={onDismiss}
          className="text-blue-900 hover:bg-blue-100 rounded p-1"
          aria-label="Dismiss"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  )
}
