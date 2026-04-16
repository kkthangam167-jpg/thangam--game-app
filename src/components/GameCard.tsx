import { useMemo, useState } from 'react'
import type { Game } from '../services/game-service'
import styles from './GameCard.module.css'

const platformLabel: Record<string, string> = {
  pc: 'PC',
  playstation: 'PS',
  xbox: 'XB',
  ios: 'iOS',
  android: 'AN',
  mac: 'MAC',
  linux: 'LX',
}

interface Props {
  game: Game
}

const getOptimizedImageUrl = (url: string | null) => {
  if (!url) return ''
  if (url.includes('/media/games/')) {
    return url.replace('/media/games/', '/media/crop/600/400/games/')
  }
  return url
}

const buildPosterDataUri = (title: string) => {
  const safeTitle = title.replace(/&/g, '&amp;').replace(/</g, '&lt;')
  const colors = [
    ['#4e54c8', '#8f94fb'],
    ['#11998e', '#38ef7d'],
    ['#f12711', '#f5af19'],
    ['#1d2671', '#c33764'],
    ['#16222a', '#3a6073'],
    ['#614385', '#516395'],
  ]
  const seed = title.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0)
  const [from, to] = colors[seed % colors.length]
  const svg = `
<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 600 400'>
  <defs>
    <linearGradient id='g' x1='0' y1='0' x2='1' y2='1'>
      <stop offset='0%' stop-color='${from}'/>
      <stop offset='100%' stop-color='${to}'/>
    </linearGradient>
  </defs>
  <rect width='600' height='400' fill='url(#g)'/>
  <circle cx='520' cy='80' r='120' fill='rgba(255,255,255,0.08)'/>
  <circle cx='80' cy='340' r='140' fill='rgba(0,0,0,0.14)'/>
  <text x='36' y='336' fill='rgba(255,255,255,0.95)' font-family='Segoe UI, Arial, sans-serif'
        font-size='42' font-weight='700'>${safeTitle.slice(0, 22)}</text>
</svg>`
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`
}

const GameCard = ({ game }: Props) => {
  const offlinePoster = useMemo(() => buildPosterDataUri(game.name), [game.name])
  const [imageSrc, setImageSrc] = useState(
    getOptimizedImageUrl(game.background_image) || offlinePoster,
  )

  return (
    <article className={styles.card}>
      <div className={styles.poster}>
        <img
          src={imageSrc}
          alt={game.name}
          loading="lazy"
          onError={() => setImageSrc(offlinePoster)}
        />
      </div>
      <div className={styles.body}>
        <div className={styles.meta}>
          <div className={styles.platforms}>
            {game.parent_platforms?.slice(0, 5).map(({ platform }) => (
              <span key={platform.id} className={styles.platform}>
                {platformLabel[platform.slug] ?? platform.name.slice(0, 2).toUpperCase()}
              </span>
            ))}
          </div>
          <span className={styles.rating}>{Math.round(game.rating * 10)}</span>
        </div>
        <h3 className={styles.title}>{game.name}</h3>
      </div>
    </article>
  )
}

export default GameCard
