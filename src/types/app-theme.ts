/**
 * 应用主题模式
 */
export type AppThemeMode = 'light' | 'dark' | 'system'

/**
 * 应用主题背景模式 默认|跟随主题色
 */
export type AppThemeBackgroundMode = 'default' | 'follow-primary'

/**
 * 应用主题状态
 */
export interface AppThemeState {
  // 当前使用的默认主题下标
  currPrimaryColorIndex: number
  // 主题色
  primaryColor: string
  // 主题模式
  themeMode: AppThemeMode
  // 应用主题背景模式 默认|跟随主题色
  bgMode: AppThemeBackgroundMode
  // 当前是否为 dark
  dark: boolean
}
