/**
 * 任务日志记录器
 */
export interface Logger {
  info:ConsoleMethod
  warn:ConsoleMethod
  error:ConsoleMethod
  debug:ConsoleMethod
}

/**
 * 日志记录的函数参数类型，复用 console
 */
export type ConsoleMethod = Console['log']
