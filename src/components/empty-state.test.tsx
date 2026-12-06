import { render, screen } from '@testing-library/react'
import { Bot } from 'lucide-react'
import { describe, expect, test } from 'vitest'
import { EmptyState } from './empty-state'

describe('EmptyState', () => {
  test('shows a title heading and a description', () => {
    render(
      <EmptyState icon={Bot} title="No robots yet" description="Robots appear here once paired." />,
    )

    expect(screen.getByRole('heading', { name: 'No robots yet' })).toBeInTheDocument()
    expect(screen.getByText('Robots appear here once paired.')).toBeInTheDocument()
  })

  test('the icon is decorative, so it is hidden from assistive tech', () => {
    const { container } = render(<EmptyState icon={Bot} title="No robots yet" />)

    expect(container.querySelector('svg')).toHaveAttribute('aria-hidden', 'true')
  })

  test('renders the action slot when given', () => {
    render(<EmptyState icon={Bot} title="No robots yet" action={<button>Pair a robot</button>} />)

    expect(screen.getByRole('button', { name: 'Pair a robot' })).toBeInTheDocument()
  })

  test('description and action are optional', () => {
    render(<EmptyState icon={Bot} title="No robots yet" />)

    expect(screen.queryByRole('button')).not.toBeInTheDocument()
  })

  test('forwards props and merges className onto the root', () => {
    render(<EmptyState icon={Bot} title="No robots yet" className="mt-8" data-testid="empty" />)

    expect(screen.getByTestId('empty')).toHaveClass('mt-8')
    expect(screen.getByTestId('empty')).toHaveClass('empty-state')
  })
})
