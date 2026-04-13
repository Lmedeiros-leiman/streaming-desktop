import {
  youtubeLiveApiReference,
  type YouTubeLiveApiReference,
} from '../domain/youtube-live-api-reference'
import type { YouTubeLiveApiRepository } from './youtube-live-api-repository'

export function createStaticYouTubeLiveApiRepository(): YouTubeLiveApiRepository {
  return {
    getReference(): YouTubeLiveApiReference {
      return youtubeLiveApiReference
    },
  }
}
