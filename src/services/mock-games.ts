import type { Game } from './game-service'

const pc = { platform: { id: 1, name: 'PC', slug: 'pc' } }
const playstation = {
  platform: { id: 2, name: 'PlayStation', slug: 'playstation' },
}
const xbox = { platform: { id: 3, name: 'Xbox', slug: 'xbox' } }
const mac = { platform: { id: 5, name: 'Macintosh', slug: 'mac' } }
const linux = { platform: { id: 6, name: 'Linux', slug: 'linux' } }

export const mockGames: Game[] = [
  {
    id: 1001,
    name: 'Grand Theft Auto V',
    rating: 4.7,
    background_image: '/images/games/gta5.png',
    parent_platforms: [pc, playstation, xbox],
  },
  {
    id: 1002,
    name: 'The Witcher 3: Wild Hunt',
    rating: 4.8,
    background_image: '/images/games/witcher3.jpg',
    parent_platforms: [pc, playstation, xbox, nintendoPlatform()],
  },
  {
    id: 1003,
    name: 'Portal 2',
    rating: 4.6,
    background_image: '/images/games/portal2.jpg',
    parent_platforms: [pc, playstation, xbox, mac, linux],
  },
  {
    id: 1004,
    name: 'Red Dead Redemption 2',
    rating: 4.7,
    background_image: '/images/games/rdr2.jpg',
    parent_platforms: [pc, playstation, xbox],
  },
  {
    id: 1005,
    name: 'Cyberpunk 2077',
    rating: 4.2,
    background_image: '/images/games/cyberpunk2077.jpg',
    parent_platforms: [pc, playstation, xbox],
  },
  {
    id: 1007,
    name: 'Elden Ring',
    rating: 4.6,
    background_image: '/images/games/eldenring.jpg',
    parent_platforms: [pc, playstation, xbox],
  },
  {
    id: 1010,
    name: 'God of War',
    rating: 4.6,
    background_image: '/images/games/godofwar.jpg',
    parent_platforms: [pc, playstation],
  },
  {
    id: 1015,
    name: "Baldur's Gate 3",
    rating: 4.8,
    background_image: '/images/games/bg3.jpg',
    parent_platforms: [pc, playstation, xbox, mac],
  },
  {
    id: 1017,
    name: 'Apex Legends',
    rating: 4.0,
    background_image: '/images/games/apex.jpg',
    parent_platforms: [pc, playstation, xbox],
  },
]

function nintendoPlatform() {
  return { platform: { id: 7, name: 'Nintendo', slug: 'nintendo' } }
}
