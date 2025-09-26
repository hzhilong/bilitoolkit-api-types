import type { AppThemeState } from '../app-theme'
import type { BiliAccountInfo } from '../bili/bili-account.ts'

/**
 * 事件相关的API（单向通信）
 */
export interface ToolkitEventApi {
  /**
   * 监听窗口显示（需要首次进入监听的话，需要使用preload.js）
   */
  onWindowShown(listener: () => void): Promise<void>

  /**
   * 监听应用主题变化
   */
  onUpdateAppTheme(listener: (theme: AppThemeState) => void): Promise<void>

  /**
   * 监听账号退出
   */
  onAccountLogout(listener: (account: BiliAccountInfo) => void): Promise<void>

  /**
   * 监听事件
   */
  on(eventName: string, listener: (...data: unknown[]) => void): Promise<void>

  /**
   * 发射事件
   */
  emit(eventName: string, ...data: unknown[]): Promise<void>
}
