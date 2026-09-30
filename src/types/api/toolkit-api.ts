import type { ToolkitBiliApi } from './toolkit-api-bili.js'
import type { ToolkitDBApi } from './toolkit-api-db.js'
import type { ToolkitEventApi } from './toolkit-api-event.js'
import type { ToolkitFileApi } from './toolkit-api-file.js'
import type { ToolkitSystemApi } from './toolkit-api-system.js'
import type { ToolkitWindowApi } from './toolkit-api-window.js'
import type { ToolkitGlobalDataApi } from './toolkit-api-global.js'
import type { ToolkitUserApi } from './toolkit-api-user.js'
import type { ToolkitTimerApi } from './toolkit-api-timer.js'
import type { ToolkitDownloadApi } from './toolkit-api-download.js'
import type { ToolkitMediaApi } from './toolkit-api-media.js'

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
  /**
   * 定时器 API
   */
  timer: ToolkitTimerApi
  /**
   * 文件下载 API
   */
  download: ToolkitDownloadApi

  /**
   * 视频等媒体文件的受控处理能力
   */
  media: ToolkitMediaApi
}
