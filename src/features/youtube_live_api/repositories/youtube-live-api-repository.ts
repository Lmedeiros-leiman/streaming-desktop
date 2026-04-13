import type { YouTubeLiveApiReference } from '../domain/youtube-live-api-reference'

export interface YouTubeLiveApiRepository {
  getReference(): YouTubeLiveApiReference
}
