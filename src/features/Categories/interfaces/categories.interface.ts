export interface CategoriesResponse {
  results: number
  metadata: Metadata
  data: CategoriesInterface[]
}

export interface Metadata {
  currentPage: number
  numberOfPages: number
  limit: number
}

export interface CategoriesInterface {
  _id: string
  name: string
  slug: string
  image: string
  createdAt: string
  updatedAt: string
}
