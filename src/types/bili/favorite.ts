/**
 * 收藏夹元数据
 */
export interface FavMetaInfo {
  id: number
  fid: number
  mid: number
  /** 属性位二进制值表
   * 位说明：
   * 1 -> 私有收藏夹: 0=公开, 1=私有
   * 2 -> 是否为默认收藏夹: 0=默认, 1=其他
   *
   * 示例：
   * 默认收藏夹 公开 0       0 0000
   * 默认收藏夹 私有 1       0 0001
   * 其他收藏夹 公开 22      1 0110
   * 其他收藏夹 私有 23      1 0111
   * 其他收藏夹 公开 54      11 0110
   * 其他收藏夹 私有 55      11 0111
   */
  attr: number
  title: string
  cover: string
  ctime: number
  mediaCount: number
}

/**
 * 收藏夹状态数
 */
export interface FavCntInfo {
  /** 收藏数 */
  collect: number
  /** 播放数 */
  play: number
  /** 弹幕数 */
  danmaku: number
  /** 分享数 */
  share: number
  /** 点赞数 */
  thumb_up: number
}
