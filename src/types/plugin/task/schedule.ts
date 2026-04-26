/**
 * 任务调度配置
 */
export type TaskSchedule =
  | {
      /** cron 表达式调度 */
      type: 'cron'

      /** cron 表达式 */
      value: string
    }
  | {
      /** 固定间隔调度 */
      type: 'interval'

      /** 间隔时间（秒） */
      value: string
    }
