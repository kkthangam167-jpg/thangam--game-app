import { useEffect, useState } from 'react'
import { genres as staticGenres, type Genre } from '../services/game-service'

interface UseGenresResult {
  data: Genre[]
  loading: boolean
}

const useGenres = (): UseGenresResult => {
  const [data, setData] = useState<Genre[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    setData(staticGenres)
    setLoading(false)
  }, [])

  return { data, loading }
}

export default useGenres
