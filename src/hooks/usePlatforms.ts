import { useEffect, useState } from 'react'
import {
  platforms as staticPlatforms,
  type Platform,
} from '../services/game-service'

interface UsePlatformsResult {
  data: Platform[]
  loading: boolean
}

const usePlatforms = (): UsePlatformsResult => {
  const [data, setData] = useState<Platform[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    setData(staticPlatforms)
    setLoading(false)
  }, [])

  return { data, loading }
}

export default usePlatforms
