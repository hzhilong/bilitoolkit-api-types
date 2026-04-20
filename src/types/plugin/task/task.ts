/* eslint-disable @typescript-eslint/no-explicit-any */
import type { TaskConfigSchema, TaskConfigField, InferConfig } from './config'
import type { Logger } from '../../common/logger'
import type { TaskSchedule } from './schedule'
import type { ToolkitApi } from '../../api/toolkit-api'

/**
 * 任务执行上下文
 */
export interface TaskContext<C = Record<string, any>> {
  /** 用户填写的配置 */
  config?: C

  /** 日志记录器 */
  logger: Logger

  /** 工具 API */
  api: Omit<ToolkitApi, 'window' | 'system' | 'user' | 'bili'>

  /** 网络请求方法 */
  fetcher: typeof fetch

  /**
   * 取消信号
   */
  signal?: AbortSignal

  /** 执行时间 */
  runAt: Date
}

/**
 * 任务执行结果
 */
export interface TaskResult {
  /** 是否执行成功 */
  success: boolean
  /** 简要信息 */
  message: string
  /** 详情，支持html */
  details?: string
}

/**
 * 定时任务插件接口
 */
export interface TaskPlugin<T extends readonly TaskConfigField[] = any> {
  /**
   * 任务配置结构定义
   */
  taskConfigSchema?: TaskConfigSchema<T>

  /**
   * 获取调度配置
   * - 不提供则表示该任务仅支持手动执行
   */
  defaultSchedule?: TaskSchedule

  /**
   * 执行任务
   */
  run(context: TaskContext<InferConfig<T>>): Promise<TaskResult>
}
