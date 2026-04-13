import { asyncStatus } from '@shared/types/async-status'
import { createStaticYouTubeLiveApiRepository } from '../repositories/static-youtube-live-api-repository'
import type { YouTubeLiveApiRepository } from '../repositories/youtube-live-api-repository'

const defaultRepository = createStaticYouTubeLiveApiRepository()

export function useYouTubeLiveApiService(
  repository: YouTubeLiveApiRepository = defaultRepository,
) {
  const reference = repository.getReference()

  return {
    state: {
      reference,
    },
    status: asyncStatus.success,
    actions: {},
  }
}
