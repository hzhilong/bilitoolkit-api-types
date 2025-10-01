import type { FavMetaInfo } from '../types/bili/favorite.ts'

export class FavUtils {
  /**
   * 是否为默认收藏夹
   */
  static isDefault(fav: FavMetaInfo) {
    if (fav.attr == null) return false
    return ((fav.attr >> 1) & 1) !== 1
  }

  /**
   * 剩余可收藏数量
   */
  static getRemainingCount(fav: FavMetaInfo) {
    return this.isDefault(fav) ? 50000 - fav.mediaCount : 1000 - fav.mediaCount
  }
}
