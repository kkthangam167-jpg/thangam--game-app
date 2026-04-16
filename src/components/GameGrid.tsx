import type { Game } from '../services/game-service'
import GameCard from './GameCard'
import Skeleton from './Skeleton'
import styles from './GameGrid.module.css'

interface Props {
  games: Game[]
  loading: boolean
  error: string
}

const GameGrid = ({ games, loading, error }: Props) => {
  if (error) return <p className={styles.feedback}>{error}</p>

  if (loading) {
    return (
      <section className={styles.grid} aria-label="Loading games">
        {Array.from({ length: 9 }).map((_, index) => (
          <Skeleton key={index} />
        ))}
      </section>
    )
  }

  if (!games.length) return <p className={styles.feedback}>No games found.</p>

  return (
    <section className={styles.grid}>
      {games.map((game) => (
        <GameCard key={game.id} game={game} />
      ))}
    </section>
  )
}

export default GameGrid
