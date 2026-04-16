import type { UserInfo } from '@ybgnb/bili-api'

/**
 * 用户 API
 */
export interface ToolkitUserApi {
  /**
   * 切换用户
   * @description 切换成功后，浏览器环境会被注入相关用户的cookie
   */
  switchUser(): Promise<UserInfo>
}
