import type { ToolkitAccountApi } from './toolkit-api-account'
import type { ToolkitBiliApi } from './toolkit-api-bili'
import type { ToolkitDBApi } from './toolkit-api-db'
import type { ToolkitEventApi } from './toolkit-api-event'
import type { ToolkitFileApi } from './toolkit-api-file'
import type { ToolkitSystemApi } from './toolkit-api-system'
import type { ToolkitWindowApi } from './toolkit-api-window'
import type { ToolkitGlobalDataApi } from './toolkit-api-global.ts'

/**
 * 工具箱全局API定义
 */
export interface ToolkitApi {
  /**
   * 窗口管理
   */
  window: ToolkitWindowApi
  /**
   * 系统级别的API
   */
  system: ToolkitSystemApi
  /**
   * 数据库API
   */
  db: ToolkitDBApi
  /**
   * 文件API
   */
  file: ToolkitFileApi
  /**
   * 哔哩账号管理
   */
  account: ToolkitAccountApi
  /**
   * 哔哩 API
   */
  biliApi: ToolkitBiliApi
  /**
   * 事件 API
   */
  event: ToolkitEventApi
  /**
   * 全局数据API
   */
  global: ToolkitGlobalDataApi
}
