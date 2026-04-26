/**
 * 任务日志记录器
 */
export interface TaskLogger {
  info: ConsoleMethod
  warn: ConsoleMethod
  error: ConsoleMethod
  debug: ConsoleMethod
}

/**
 * 任务日志级别
 */
export type TaskLogLevel = keyof TaskLogger

/**
 * 日志记录的函数参数类型，复用 console
 */
export type ConsoleMethod = Console['log']
