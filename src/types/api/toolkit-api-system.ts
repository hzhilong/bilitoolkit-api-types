import type { AppLog } from '../common/app-log.js'
import type { AppThemeState } from '../common/app-theme.js'
import type { LogLevel } from '@ybgnb/utils'

/**
 * 系统相关的API
 */
export interface ToolkitSystemApi {
  /**
   * ping
   * 主进程返回 true
   */
  ping(): Promise<boolean>
  /**
   * 使用系统默认浏览器浏览网页
   */
  browsePage(path: string): Promise<void>

  /**
   * 打开资源管理器并定位到文件或者文件夹（绝对路径）
   */
  showItemInFolder(path: string): Promise<void>

  /**
   * 打开资源管理器并定位到文件或者文件夹（相对于当前插件文件夹的路径）
   */
  showItemInPluginFolder(relativePath: string): Promise<void>

  /**
   * 保存日志
   */
  saveLog(appLog: AppLog): Promise<void>

  /**
   * 获取日志级别
   */
  getLogLevel(): Promise<LogLevel>

  /**
   * 系统是否处于深色模式（系统模式，非应用设置）
   */
  shouldUseDarkColors(): Promise<boolean>

  /**
   * 获取应用主题状态
   */
  getAppThemeState(): Promise<AppThemeState>
}
