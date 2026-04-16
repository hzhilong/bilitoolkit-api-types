import type { ToolkitBiliApi } from './toolkit-api-bili'
import type { ToolkitDBApi } from './toolkit-api-db'
import type { ToolkitEventApi } from './toolkit-api-event'
import type { ToolkitFileApi } from './toolkit-api-file'
import type { ToolkitSystemApi } from './toolkit-api-system'
import type { ToolkitWindowApi } from './toolkit-api-window'
import type { ToolkitGlobalDataApi } from './toolkit-api-global.ts'
import type { ToolkitUserApi } from './toolkit-api-user'

/**
 * 工具箱全局 API 定义
 */
export interface ToolkitApi {
  /**
   * 窗口管理 API
   */
  window: ToolkitWindowApi
  /**
   * 系统级别的 API
   */
  system: ToolkitSystemApi
  /**
   * 数据库 API
   */
  db: ToolkitDBApi
  /**
   * 文件 API
   */
  file: ToolkitFileApi
  /**
   * 用户 API
   */
  user: ToolkitUserApi
  /**
   * bili API
   */
  bili: ToolkitBiliApi
  /**
   * 事件 API
   */
  event: ToolkitEventApi
  /**
   * 全局数据 API
   */
  global: ToolkitGlobalDataApi
}
