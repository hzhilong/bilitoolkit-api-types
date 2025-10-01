// 哔哩账号相关

/**
 * 已登录的账号
 */
export type BiliAccountInfo = Omit<{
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
  // 其他字段
  [k: string]: any
}, 'cookies' | 'bili_jct'>

/**
 * 接口请求中需要的账号cookie
 */
export interface BiliAccountCookie {
  // cookies
  cookies: string
  // csrf
  bili_jct: string
}

/**
 * 完整的哔哩哔哩账号信息（包含cookie等隐私数据），插件需要请求授权才能获得
 */
export interface BiliAccount extends BiliAccountInfo, BiliAccountCookie {
}

/**
 * 插件使用BiliAPI模块只需要传这个对象（例子：user.getMyInfo）
 */
export interface BiliAccountId {
  uid: number;
}


/**
 * VIP 信息
 */
export interface VIP {
  /** 会员类型: 0=无, 1=月度大会员, 2=年度以上大会员 */
  vipType: number
  /** 会员到期时间, 时间戳（毫秒） */
  vipDueDate: number
  /** 大会员状态: 0=无, 1=有 */
  vipStatus: number
}
