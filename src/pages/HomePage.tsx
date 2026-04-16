import { useEffect, useState } from 'react'
import GameGrid from '../components/GameGrid'
import GenreList from '../components/GenreList'
import Navbar from '../components/Navbar'
import PlatformSelector from '../components/PlatformSelector'
import SortSelector from '../components/SortSelector'
import useGames from '../hooks/useGames'
import useGenres from '../hooks/useGenres'
import usePlatforms from '../hooks/usePlatforms'
import type { GameQuery } from '../services/game-service'
import styles from './HomePage.module.css'

interface Props {
  query: GameQuery
  isDarkMode: boolean
  onSearchChange: (searchText: string) => void
  onSelectGenre: (genreId: number | null) => void
  onSelectPlatform: (platformId: number | null) => void
  onSortChange: (sortOrder: string) => void
  onToggleDarkMode: () => void
}

const HomePage = ({
  query,
  isDarkMode,
  onSearchChange,
  onSelectGenre,
  onSelectPlatform,
  onSortChange,
  onToggleDarkMode,
}: Props) => {
  const { data: games, loading, error } = useGames(query)
  const { data: genres } = useGenres()
  const { data: platforms } = usePlatforms()
  const [isGenresOpen, setIsGenresOpen] = useState(false)

  const selectedGenre = genres.find((genre) => genre.id === query.selectedGenre)
  const heading = `${selectedGenre?.name ?? 'All'} Games`

  useEffect(() => {
    setIsGenresOpen(false)
  }, [query.selectedGenre])

  return (
    <div className={styles.shell}>
      <Navbar
        searchText={query.searchText}
        isDarkMode={isDarkMode}
        onSearchChange={onSearchChange}
        onToggleDarkMode={onToggleDarkMode}
      />

      <div className={styles.layout}>
        <button
          type="button"
          className={styles.genreToggle}
          aria-expanded={isGenresOpen}
          aria-controls="mobile-genres-panel"
          onClick={() => setIsGenresOpen((prev) => !prev)}
        >
          <span>Genres</span>
          <span className={styles.genreToggleValue}>
            {selectedGenre?.name ?? 'All Games'}
          </span>
        </button>

        <aside
          id="mobile-genres-panel"
          className={`${styles.sidebar} ${isGenresOpen ? styles.sidebarOpen : ''}`}
        >
          <GenreList
            genres={genres}
            selectedGenre={query.selectedGenre}
            onSelectGenre={onSelectGenre}
          />
        </aside>

        <main className={styles.main}>
          <h1 className={styles.title}>{heading}</h1>
          <div className={styles.filters}>
            <PlatformSelector
              platforms={platforms}
              selectedPlatform={query.selectedPlatform}
              onSelectPlatform={onSelectPlatform}
            />
            <SortSelector selectedSort={query.sortOrder} onSelectSort={onSortChange} />
          </div>
          <GameGrid games={games} loading={loading} error={error} />
        </main>
      </div>
    </div>
  )
}

export default HomePage
