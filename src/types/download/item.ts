import type { VideoInfoSnapshot, VideoPartSnapshot } from './snapshot.js'
import type { DownloadResource } from './resource.js'

/**
 * 视频下载项
 */
export interface DownloadVideo {
  /** 视频信息快照 */
  snapshot: VideoInfoSnapshot
  /** 分 P */
  parts: DownloadVideoPart[]
}

/**
 * 视频分 P 下载项
 */
export interface DownloadVideoPart {
  /** 视频分 P 信息快照 */
  snapshot: VideoPartSnapshot
  /** 子目录（相对路径。插件文件路径为根目录） */
  subdirectory?: string
  /** 下载资源 */
  resources: DownloadResource[]
}
