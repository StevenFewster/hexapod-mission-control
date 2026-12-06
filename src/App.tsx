import { sampleData as robots } from './features/fleet/sample-data'
import { FleetGrid } from './features/fleet/components/fleet-grid'

function App() {
  return (
    <>
      <h1 className="text-live font-mono">Hexapod Mission Control</h1>
      <header>
        <h1>Fleet</h1>
        <h2 className="text-muted">{robots.length} robots</h2>
      </header>
      <FleetGrid robots={robots} />
    </>
  )
}

export default App
