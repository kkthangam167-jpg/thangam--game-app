import { useEffect, useState } from 'react'
import HomePage from './pages/HomePage'
import type { GameQuery } from './services/game-service'

function App() {
  const [gameQuery, setGameQuery] = useState<GameQuery>({
    searchText: '',
    selectedGenre: null,
    selectedPlatform: null,
    sortOrder: 'relevance',
  })
  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    const saved = localStorage.getItem('theme')
    if (saved) return saved === 'dark'
    return window.matchMedia('(prefers-color-scheme: dark)').matches
  })

  useEffect(() => {
    document.documentElement.setAttribute(
      'data-theme',
      isDarkMode ? 'dark' : 'light',
    )
    localStorage.setItem('theme', isDarkMode ? 'dark' : 'light')
  }, [isDarkMode])

  return (
    <HomePage
      query={gameQuery}
      isDarkMode={isDarkMode}
      onSearchChange={(searchText) =>
        setGameQuery((prev) => ({ ...prev, searchText }))
      }
      onSelectGenre={(selectedGenre) =>
        setGameQuery((prev) => ({ ...prev, selectedGenre }))
      }
      onSelectPlatform={(selectedPlatform) =>
        setGameQuery((prev) => ({ ...prev, selectedPlatform }))
      }
      onSortChange={(sortOrder) => setGameQuery((prev) => ({ ...prev, sortOrder }))}
      onToggleDarkMode={() => setIsDarkMode((prev) => !prev)}
    />
  )
}

export default App
