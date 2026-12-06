import { render, screen, within } from '@testing-library/react'
import { describe, expect, test } from 'vitest'
import { makeRobot } from '../testing/make-robot'
import { FleetGrid } from './fleet-grid'

const robots = [
  makeRobot({ id: 'rb_atlas', callsign: 'Atlas' }),
  makeRobot({ id: 'rb_borealis', callsign: 'Borealis', status: 'on-mission' }),
  makeRobot({ id: 'rb_echo', callsign: 'Echo', status: 'fault', faultReason: 'Overheat' }),
]

const callsignsInOrder = () =>
  screen.getAllByRole('article').map((card) => within(card).getByRole('heading').textContent)

describe('FleetGrid', () => {
  test('renders one card per robot, in order, as a list', () => {
    render(<FleetGrid robots={robots} />)

    expect(screen.getAllByRole('listitem')).toHaveLength(3)
    expect(callsignsInOrder()).toEqual(['Atlas', 'Borealis', 'Echo'])
  })

  test('shows the empty state, and no list, when there are no robots', () => {
    render(<FleetGrid robots={[]} />)

    expect(screen.getByRole('heading', { name: /no robots/i })).toBeInTheDocument()
    expect(screen.queryByRole('list')).not.toBeInTheDocument()
  })

  // Keys are identity. With key={robot.id}, React MOVES each robot's DOM node
  // when the order changes. With key={index}, it keeps nodes in place and
  // rewrites their contents, so "Atlas's card" becomes a different element
  // (and any state inside it, like typed input, stays behind).
  test('each card keeps its DOM node when the list reorders', () => {
    const { rerender } = render(<FleetGrid robots={robots} />)
    const atlasBefore = screen.getByRole('article', { name: 'Atlas' })

    rerender(<FleetGrid robots={[...robots].reverse()} />)

    expect(callsignsInOrder()).toEqual(['Echo', 'Borealis', 'Atlas'])
    expect(screen.getByRole('article', { name: 'Atlas' })).toBe(atlasBefore)
  })
})
