import type { Genre } from '../services/game-service'
import styles from './GenreList.module.css'

interface Props {
  genres: Genre[]
  selectedGenre: number | null
  onSelectGenre: (genreId: number | null) => void
}

const GenreList = ({ genres, selectedGenre, onSelectGenre }: Props) => (
  <section className={styles.wrapper}>
    <h2 className={styles.title}>Genres</h2>
    <ul className={styles.list}>
      <li>
        <button
          type="button"
          className={`${styles.item} ${selectedGenre === null ? styles.active : ''}`}
          onClick={() => onSelectGenre(null)}
        >
          <span className={styles.pill}>All</span>
          <span>All Games</span>
        </button>
      </li>
      {genres.map((genre) => (
        <li key={genre.id}>
          <button
            type="button"
            className={`${styles.item} ${selectedGenre === genre.id ? styles.active : ''}`}
            onClick={() => onSelectGenre(genre.id)}
          >
            <span className={styles.pill}>{genre.name.slice(0, 1)}</span>
            <span>{genre.name}</span>
          </button>
        </li>
      ))}
    </ul>
  </section>
)

export default GenreList
