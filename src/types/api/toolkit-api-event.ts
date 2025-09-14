import type { AppThemeState } from '../app-theme'
import type { LoggedInAccount } from '../bili/bili-account'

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
  onAccountLogout(listener: (account: LoggedInAccount) => void): Promise<void>

  /**
   * 监听事件
   */
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  on(eventName: string, listener: (...data: any[]) => void): Promise<void>

  /**
   * 发射事件
   */
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  emit(eventName: string, ...data: any[]): Promise<void>
}
