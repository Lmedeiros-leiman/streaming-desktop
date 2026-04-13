export const asyncStatus = {
  idle: 'idle',
  loading: 'loading',
  success: 'success',
  error: 'error',
} as const

export type AsyncStatus = (typeof asyncStatus)[keyof typeof asyncStatus]
