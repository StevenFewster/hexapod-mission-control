import type { ComponentProps } from 'react'
import type { LucideIcon } from 'lucide-react'
import { cn } from '@/lib/cn'

export function EmptyState({
  icon: Icon,
  title,
  description,
  action,
  ...rest
}: ComponentProps<'div'> & {
  icon: LucideIcon
  title: string
  description?: string
  action?: React.ReactNode
}) {
  const { className, ...divRest } = rest
  return (
    <div className={cn('empty-state', className)} {...divRest}>
      {Icon && <Icon aria-hidden="true" size={16} className="size-4 shrink-0" />}
      <h2>{title}</h2>
      {description && <p>{description}</p>}
      {action && <div className="empty-state-action">{action}</div>}
    </div>
  )
}
