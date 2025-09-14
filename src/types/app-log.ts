export type LogLevel = 'trace' | 'debug' | 'info' | 'warn' | 'error' | 'fatal'

/**
 * 应用日志
 */
export interface AppLog {
  level: LogLevel
  message: unknown
  args?: unknown[]
}
