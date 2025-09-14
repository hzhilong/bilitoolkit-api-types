// 哔哩账号相关

/**
 * 已登录的账号
 */
export interface LoggedInAccount {
  _id: string
  // uid
  mid: number
  // 名称
  name: string
  // 头像
  face: string
  // 性别：男 女 保密
  sex: string
  // 等级
  level: number
  // 空间签名
  sign: string
  // 节操 默认70
  moral: number
  // 封禁状态：0：正常 1：被封
  silence: number
  // 关注数
  following: number
  // 粉丝数
  follower: number
}

/**
 * 接口请求中需要的账号cookie
 */
export interface AccountCookie {
  // cookies
  cookies: string
  // csrf
  bili_jct: string
  // uid
  uid: string
}

/**
 * 已授权给插件的账号
 */
export interface AuthAccount extends LoggedInAccount, AccountCookie {}
