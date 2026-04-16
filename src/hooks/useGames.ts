import { AxiosError } from 'axios'
import { useEffect, useState } from 'react'
import {
  fetchGames,
  type Game,
  type GameQuery,
} from '../services/game-service'
import { mockGames } from '../services/mock-games'

interface UseGamesResult {
  data: Game[]
  loading: boolean
  error: string
}

const useGames = (query: GameQuery): UseGamesResult => {
  const [data, setData] = useState<Game[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    const controller = new AbortController()

    const loadGames = async () => {
      setLoading(true)
      setError('')

      try {
        const games = await fetchGames(query, controller.signal)
        setData(games)
      } catch (err) {
        if (controller.signal.aborted) return
        setData(mockGames)
        setError('')
        if (!(err instanceof AxiosError && err.response?.status === 401)) {
          console.warn('Network/API issue detected. Showing offline game catalog.', err)
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      }
    }

    loadGames()
    return () => controller.abort()
  }, [
    query.searchText,
    query.selectedGenre,
    query.selectedPlatform,
    query.sortOrder,
  ])

  return { data, loading, error }
}

export default useGames
