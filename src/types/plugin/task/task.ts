import type {TaskConfig, TaskConfigSchema} from "./config";
import type {Logger} from "../../common/logger";
import type {TaskSchedule} from "./schedule";

/**
 * 任务执行上下文
 */
export interface TaskContext {
  /** 用户填写的配置 */
  config: TaskConfig

  /** 日志记录器 */
  logger: Logger

  /** 当前任务实例 ID */
  taskId: string

  /** 触发方式 手动/自动 */
  trigger: 'manual' | 'schedule'

  /** 本次执行时间 */
  runAt: Date
}

/**
 * 任务执行结果
 */
export interface TaskResult {
  /** 是否执行成功 */
  success: boolean
  /** 简要信息 */
  message?: string
}

/**
 * 定时任务插件接口
 */
export interface TaskPlugin {

  /**
   * 获取任务配置结构（用于渲染配置 UI）
   */
  getConfigSchema(): Promise<TaskConfigSchema>

  /**
   * 获取调度配置（可选）
   * - 不提供则表示该任务仅支持手动执行
   */
  getDefaultSchedule?(config: TaskConfig): TaskSchedule

  /**
   * 执行任务
   */
  run(context: TaskContext): Promise<TaskResult>
}
