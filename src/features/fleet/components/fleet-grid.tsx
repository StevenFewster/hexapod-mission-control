import type { Robot } from '../types'
import type { ComponentProps } from 'react'
import { RobotCard } from './robot-card'
import { EmptyState } from '@/components/empty-state'
import { Bot } from 'lucide-react'
import { cn } from '@/lib/cn'

export function FleetGrid({ robots, ...rest }: ComponentProps<'ul'> & { robots: Robot[] }) {
  const { className, ...ulRest } = rest
  const baseClassName = 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4'
  if (robots.length === 0) {
    return (
      <EmptyState
        icon={Bot}
        title="No robots found"
        description="There are currently no robots in the fleet."
      />
    )
  }
  return (
    <ul role="list" className={cn(baseClassName, className)} {...ulRest}>
      {robots.map((robot) => (
        <li key={robot.id} className="fleet-grid-item">
          <RobotCard robot={robot} />
        </li>
      ))}
    </ul>
  )
}
