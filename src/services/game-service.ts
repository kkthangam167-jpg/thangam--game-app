import apiClient from './api-client'

export interface Platform {
  id: number
  name: string
  slug: string
}

export interface Genre {
  id: number
  name: string
  slug: string
}

interface ParentPlatform {
  platform: Platform
}

export interface Game {
  id: number
  name: string
  background_image: string | null
  rating: number
  parent_platforms: ParentPlatform[]
}

interface FetchResponse<T> {
  results: T[]
}

export interface GameQuery {
  searchText: string
  selectedGenre: number | null
  selectedPlatform: number | null
  sortOrder: string
}

export const genres: Genre[] = [
  { id: 4, name: 'Action', slug: 'action' },
  { id: 51, name: 'Indie', slug: 'indie' },
  { id: 3, name: 'Adventure', slug: 'adventure' },
  { id: 5, name: 'RPG', slug: 'role-playing-games-rpg' },
  { id: 10, name: 'Strategy', slug: 'strategy' },
  { id: 2, name: 'Shooter', slug: 'shooter' },
  { id: 40, name: 'Casual', slug: 'casual' },
  { id: 14, name: 'Simulation', slug: 'simulation' },
  { id: 7, name: 'Puzzle', slug: 'puzzle' },
  { id: 11, name: 'Arcade', slug: 'arcade' },
  { id: 83, name: 'Platformer', slug: 'platformer' },
  { id: 1, name: 'Racing', slug: 'racing' },
  { id: 59, name: 'Massively Multiplayer', slug: 'massively-multiplayer' },
  { id: 15, name: 'Sports', slug: 'sports' },
  { id: 6, name: 'Fighting', slug: 'fighting' },
]

export const platforms: Platform[] = [
  { id: 1, name: 'PC', slug: 'pc' },
  { id: 2, name: 'PlayStation', slug: 'playstation' },
  { id: 3, name: 'Xbox', slug: 'xbox' },
  { id: 4, name: 'iOS', slug: 'ios' },
  { id: 8, name: 'Android', slug: 'android' },
  { id: 5, name: 'Macintosh', slug: 'mac' },
  { id: 6, name: 'Linux', slug: 'linux' },
]

export const sortOptions = [
  { value: 'relevance', label: 'Relevance' },
  { value: '-added', label: 'Date Added' },
  { value: 'name', label: 'Name' },
  { value: '-released', label: 'Release Date' },
  { value: '-metacritic', label: 'Popularity' },
  { value: '-rating', label: 'Average Rating' },
] as const

export const fetchGames = async (
  query: GameQuery,
  signal?: AbortSignal,
): Promise<Game[]> => {
  const params: Record<string, string | number | undefined> = {
    search: query.searchText || undefined,
    genres: query.selectedGenre ?? undefined,
    parent_platforms: query.selectedPlatform ?? undefined,
    ordering: query.sortOrder === 'relevance' ? undefined : query.sortOrder,
    page_size: 36,
  }

  const response = await apiClient.get<FetchResponse<Game>>('/games', {
    params,
    signal,
  })

  return response.data.results
}
