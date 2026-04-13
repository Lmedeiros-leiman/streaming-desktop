import { asyncStatus, type AsyncStatus } from '@shared/types/async-status'
import { startTransition, useEffect, useState } from 'react'
import type { HomeSnapshot } from '../domain/home-snapshot'
import type { HomeRepository } from '../repositories/home-repository'
import { createLocalHomeRepository } from '../repositories/local-home-repository'

type HomeState = {
  snapshot: HomeSnapshot | null
  errorMessage: string | null
}

const defaultRepository = createLocalHomeRepository()

export function useHomeService(repository: HomeRepository = defaultRepository) {
  const [state, setState] = useState<HomeState>({
    snapshot: null,
    errorMessage: null,
  })
  const [status, setStatus] = useState<AsyncStatus>(asyncStatus.loading)

  async function loadSnapshot() {
    setStatus(asyncStatus.loading)

    try {
      const snapshot = await repository.loadSnapshot()

      startTransition(() => {
        setState({
          snapshot,
          errorMessage: null,
        })
        setStatus(asyncStatus.success)
      })
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : 'The home feature could not load its snapshot.'

      startTransition(() => {
        setState((currentState) => ({
          ...currentState,
          errorMessage,
        }))
        setStatus(asyncStatus.error)
      })
    }
  }

  useEffect(() => {
    let isActive = true

    void repository
      .loadSnapshot()
      .then((snapshot) => {
        if (!isActive) {
          return
        }

        startTransition(() => {
          setState({
            snapshot,
            errorMessage: null,
          })
          setStatus(asyncStatus.success)
        })
      })
      .catch((error) => {
        if (!isActive) {
          return
        }

        const errorMessage =
          error instanceof Error ? error.message : 'The home feature could not load its snapshot.'

        startTransition(() => {
          setState((currentState) => ({
            ...currentState,
            errorMessage,
          }))
          setStatus(asyncStatus.error)
        })
      })

    return () => {
      isActive = false
    }
  }, [repository])

  return {
    state,
    status,
    actions: {
      reload: loadSnapshot,
    },
  }
}
