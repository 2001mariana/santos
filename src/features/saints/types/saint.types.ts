export interface Saint {
  name: string
  feast_day: string
  era: string
  patronage: string[]
  legacy: string
  summary: string
  image?: string
  wikipedia: string
}

export interface SaintsResponse {
  date: string
  feast_day: string
  count: number
  saints: Saint[]
}

export interface SaintSeed {
  id: string
  slug: string
  name: string
  title: string
  summary: string
  biography: string[]
  miracles: {
    id: string
    title: string
    description: string
  }[]
  categories: string[]
  birthYear: number
  deathYear: number
  image: {
    src: string
    alt: string
    width: number
    height: number
    credit: string
  }
  createdAt: string
  updatedAt: string
}