/**
 * 任务调度配置
 */
export type TaskSchedule =
  | {
  /** cron 表达式调度 */
  type: 'cron'

  /** cron 表达式 */
  expression: string
}
  | {
  /** 固定间隔调度 */
  type: 'interval'

  /** 间隔时间（毫秒） */
  ms: number
}
