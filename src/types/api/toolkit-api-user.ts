import type { UserInfoWithCookie, UserCookie, CookiesSetDetails } from '@ybgnb/bili-api'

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

  /**
   * 切换当前用户
   * @description 切换成功后，会往浏览器环境注入用cookie
   */
  switchCurrUser(user: UserInfoWithCookie): Promise<void>

  /**
   * 通过用户cookie获取用户信息，可用于检测cookie有效性
   */
  getMyInfoByCookie(userCookie: UserCookie): Promise<UserInfoWithCookie>

  /**
   * 获取 cookie（bili）
   */
  getCookie(name: string): Promise<CookiesSetDetails[]>

  /**
   * 设置 cookie（bili）
   */
  setCookie(details: CookiesSetDetails): Promise<void>

  /**
   * 移除 cookie（bili）
   */
  removeCookie(name: string): Promise<void>
}
