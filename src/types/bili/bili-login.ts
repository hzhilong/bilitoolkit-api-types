import type { BiliAccountCookie } from './bili-account.ts'

/**
 * 登录二维码
 */
export interface LoginQRCode {
  url: string;
  qrcode_key: string;
}

/**
 * 二维码登录结果
 */
export interface LoginResultOfQRCode {
  url: string;
  refresh_token: string;
  // 0：扫码登录成功   86038：二维码已失效  86090：二维码已扫码未确认   86101：未扫码
  code: number;
  timestamp: number;
  message: string;
  // 完善的cookies（带buvid3=，buvid4=）
  accountCookie?: BiliAccountCookie;
}
