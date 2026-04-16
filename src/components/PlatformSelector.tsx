import type { Platform } from '../services/game-service'
import styles from './Selector.module.css'

interface Props {
  platforms: Platform[]
  selectedPlatform: number | null
  onSelectPlatform: (platformId: number | null) => void
}

const PlatformSelector = ({
  platforms,
  selectedPlatform,
  onSelectPlatform,
}: Props) => (
  <label className={styles.selectLabel}>
    <span className={styles.labelText}>Platforms</span>
    <select
      className={styles.select}
      value={selectedPlatform ?? ''}
      onChange={(event) =>
        onSelectPlatform(event.target.value ? Number(event.target.value) : null)
      }
    >
      <option value="">All Platforms</option>
      {platforms.map((platform) => (
        <option key={platform.id} value={platform.id}>
          {platform.name}
        </option>
      ))}
    </select>
  </label>
)

export default PlatformSelector
