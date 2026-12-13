import { useState } from 'react'

function App() {
  const [games, setGames] = useState([])

  return (
    <div>
      <h1 className="text-3xl font-bold text-red-500">Indie Horror Catalog</h1>
      {games.length}
    </div>
  )
}

export default App
