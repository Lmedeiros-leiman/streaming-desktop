import type { HomeSnapshot } from '../domain/home-snapshot'

export interface HomeRepository {
  loadSnapshot(): Promise<HomeSnapshot>
}
