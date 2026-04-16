import { sortOptions } from '../services/game-service'
import styles from './Selector.module.css'

interface Props {
  selectedSort: string
  onSelectSort: (sortOrder: string) => void
}

const SortSelector = ({ selectedSort, onSelectSort }: Props) => (
  <label className={styles.selectLabel}>
    <span className={styles.labelText}>Order By</span>
    <select
      className={styles.select}
      value={selectedSort}
      onChange={(event) => onSelectSort(event.target.value)}
    >
      {sortOptions.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  </label>
)

export default SortSelector
