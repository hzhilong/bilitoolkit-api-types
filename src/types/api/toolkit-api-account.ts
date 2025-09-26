import type { BiliAccount, BiliAccountInfo } from '../bili/bili-account.ts'

export interface ToolkitAccountApi {
  /**
   * 选择账号（插件不能直接获取账号token信息，只能使用uid调用内置API。需要token可以调用tokenAuthorization）
   */
  chooseAccount(): Promise<BiliAccountInfo>

  /**
   * 弹窗让用户账号授权给给插件（cookies等敏感信息）
   */
  requestAccountAuth(uid: number): Promise<BiliAccount>
}
