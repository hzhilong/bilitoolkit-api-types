import type { UserInfoWithCookie } from '@ybgnb/bili-api'

/**
 * 用户 API
 */
export interface ToolkitUserApi {
  /**
   * 切换用户
   * @param injectCookie 切换成功后，是否往浏览器环境注入用cookie
   * @default false
   */
  switchUser(injectCookie?: boolean): Promise<UserInfoWithCookie>

  /**
   * 删除当前浏览器环境的用户cookie
   */
  delCurrUserCookie(): Promise<void>

  /**
   * 获取用户 cookie
   */
  getCurrUserCookie(): Promise<string[]>
}
