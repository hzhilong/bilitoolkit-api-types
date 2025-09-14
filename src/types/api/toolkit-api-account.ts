import type { AuthAccount, LoggedInAccount } from '../bili/bili-account'

export interface ToolkitAccountApi {
  /**
   * 选择账号（插件不能直接获取账号token信息，只能使用id调用内置API。需要token可以调用tokenAuthorization）
   */
  chooseAccount(): Promise<LoggedInAccount>;

  /**
   * 弹窗让用户授权账号cookie给插件
   */
  requestCookieAuthorization(account: LoggedInAccount): Promise<AuthAccount>;
}
