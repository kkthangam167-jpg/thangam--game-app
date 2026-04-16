import styles from './Skeleton.module.css'

const Skeleton = () => (
  <article className={styles.card}>
    <div className={styles.poster} />
    <div className={styles.body}>
      <div className={styles.meta} />
      <div className={styles.title} />
    </div>
  </article>
)

export default Skeleton
