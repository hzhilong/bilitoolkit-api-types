import type { VIP } from './user.ts'

/**
 * 用户关系
 */
export interface Relation {
  /** 用户 mid */
  mid: number
  /** 对方对于自己关系属性
   * 0：未关注
   * 2：已关注
   * 6：已互粉
   * 128：已拉黑
   */
  attribute: number
  /** 对方关注目标用户时间，秒级时间戳，互关后刷新 */
  mtime: number
  /** 目标用户将对方分组到的 id，默认 null 或数组 */
  tag: number[] | null
  /** 目标用户特别关注对方标识: 0=否, 1=是 */
  special: number
  /** 用户昵称 */
  uname: string
  /** 用户头像 URL */
  face: string
  /** 用户签名 */
  sign: string
  /** 会员信息 */
  vip: VIP
}

/** 关系操作代码 */
export const RelationAct = {
  FOLLOW: { code: 1, name: '关注', reSrc: '11' },
  UNFOLLOW: { code: 2, name: '取关', reSrc: '11' },
  BLOCK: { code: 5, name: '拉黑', reSrc: '11' },
  UNBLOCK: { code: 6, name: '取消拉黑', reSrc: '116' },
  REMOVE_FOLLOWER: { code: 7, name: '踢出粉丝', reSrc: '11' }
} as const

/** 关系操作代码 Key */
export type RelationActKey = keyof typeof RelationAct
/** 关系操作代码 Value */
export type RelationActValue = (typeof RelationAct)[RelationActKey]

/** 用户分组标签 */
export interface RelationTag {
  /** 标签 ID */
  tagId: number
  /** 标签名称 */
  name: string
  /** 数量 */
  count: number
  /** 提示信息 */
  tip?: string
}
