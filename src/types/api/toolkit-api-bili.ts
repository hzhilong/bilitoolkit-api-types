import type { UserInfo } from '@ybgnb/bili-api'

/**
 * 哔哩API
 */
export interface ToolkitBiliApi {
  /**
   * 切换用户
   * @description 切换成功后，浏览器环境会被注入相关用户的cookie
   */
  switchUser(): Promise<UserInfo>
}
