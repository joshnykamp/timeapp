import { Button } from '@/components/ui/button'

interface ModeToggleProps {
  mode: 'current' | 'meeting'
  onToggle: () => void
}

export function ModeToggle({ mode, onToggle }: ModeToggleProps) {
  return (
    <Button
      onClick={onToggle}
      variant="secondary"
      className="bg-white/20 hover:bg-white/30 text-white border-0"
    >
      {mode === 'current' ? 'Plan Meeting' : 'Current Time'}
    </Button>
  )
}
