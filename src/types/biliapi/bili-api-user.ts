import type { LoginQRCode, LoginResultOfQRCode } from '../bili/bili-login'
import type { BiliAccount, BiliAccountCookie, BiliAccountId, BiliAccountInfo } from '../bili/bili-account.ts'

/**
 * 哔哩API 用户模块
 */
export interface BiliUserApi {

  /**
   * 获取登录二维码
   */
  getLoginQRCode(): Promise<LoginQRCode>

  /**
   * 扫描二维码登录
   * @param qrcode_key  二维码key
   */
  loginByQRCode(qrcode_key: string): Promise<LoginResultOfQRCode>

  /**
   * 获取当前用户信息
   */
  getMyInfo(cookie: BiliAccountCookie): Promise<BiliAccount>
}
