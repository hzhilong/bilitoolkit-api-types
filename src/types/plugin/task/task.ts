/* eslint-disable @typescript-eslint/no-explicit-any */
import type { TaskConfigField, InferConfig, TaskConfigSchema } from './config.js'
import type { ToolkitApi } from '../../api/toolkit-api.js'
import type { TaskSchedule } from './schedule.js'
import type { Logger } from '@ybgnb/utils'

export type TaskPluginToolkitApi = Omit<ToolkitApi, 'window' | 'user' | 'bili'>

/**
 * 任务执行上下文
 */
export interface TaskContext<C = Record<string, any>> {
  /** 用户填写的配置 */
  config?: C

  /** 日志记录器 */
  logger: Logger

  /** 工具 API */
  api: TaskPluginToolkitApi

  /** 取消信号 */
  signal?: AbortSignal

  /** 是否为开发环境 */
  isDev: boolean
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
   * 任务配置结构定义（已改成从plugin-meta.json读取）
   */
  //  taskConfigSchema?: TaskConfigSchema<T>

  /**
   * 获取调度配置（已改成从plugin-meta.json读取）
   * - 不提供则表示该任务仅支持手动执行
   */
  //  defaultSchedule?: TaskSchedule

  /**
   * 执行任务
   */
  run(context: TaskContext<InferConfig<T>>): Promise<TaskResult>
}

/**
 * 任务插件元信息
 */
export interface TaskPluginMeta<T extends readonly TaskConfigField[] = any> {
  /**
   * 任务配置结构定义
   */
  taskConfigSchema?: TaskConfigSchema<T>

  /**
   * 调度配置
   * - 不提供则表示该任务仅支持手动执行
   */
  taskSchedule?: TaskSchedule

  /**
   * 提示信息
   */
  alert?: string
}
