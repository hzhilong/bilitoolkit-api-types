/** 番剧信息 */
export interface Bangumi {
  /** 剧集ssid */
  seasonId: number
  /** 剧集mdid */
  mediaId: number
  /** 剧集类型 */
  seasonType: string
  /** 剧集类型名称 */
  seasonTypeName: string
  /** 标题 */
  title: string
  /** 封面 URL */
  cover: string
  /** 总集数 */
  totalCount: number
  /** 徽章信息 */
  badge: string
  /** 徽章类型 */
  badgeType: number
  /** 番剧链接 URL */
  url: string
  /** 关注状态*/
  followStatus: number
}
