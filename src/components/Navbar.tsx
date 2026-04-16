import SearchInput from './SearchInput'
import styles from './Navbar.module.css'

interface Props {
  searchText: string
  isDarkMode: boolean
  onSearchChange: (value: string) => void
  onToggleDarkMode: () => void
}

const Navbar = ({
  searchText,
  isDarkMode,
  onSearchChange,
  onToggleDarkMode,
}: Props) => (
  <header className={styles.navbar}>
    <div className={styles.logo} aria-label="GameHub">
      <span className={styles.logoMark}>▼</span>
    </div>

    <div className={styles.searchSlot}>
      <SearchInput value={searchText} onSearchChange={onSearchChange} />
    </div>

    <button
      type="button"
      className={styles.toggle}
      onClick={onToggleDarkMode}
      aria-label="Toggle dark mode"
      aria-pressed={isDarkMode}
    >
      <span className={styles.track} data-active={isDarkMode}>
        <span className={styles.thumb} />
      </span>
      <span className={styles.toggleText}>Dark Mode</span>
    </button>
  </header>
)

export default Navbar
