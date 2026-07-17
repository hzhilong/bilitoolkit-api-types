import type { VideoDownloadResource } from './resource/video.js'
import type { AudioDownloadResource } from './resource/audio.js'
import type { CoverDownloadResource } from './resource/cover.js'
import type { SubtitleDownloadResource } from './resource/subtitle.js'
import type { DMDownloadResource } from './resource/dm.js'

/**
 * 下载资源映射
 */
export interface DownloadResourceMap {
  video: VideoDownloadResource
  audio: AudioDownloadResource
  cover: CoverDownloadResource
  subtitle: SubtitleDownloadResource
  dm: DMDownloadResource
}

/**
 * 下载资源类型
 */
export type DownloadResourceType = keyof DownloadResourceMap

/**
 * 下载资源类型对应的名称映射
 */
export const downloadResourceNameMap = {
  audio: '音频',
  video: '视频',
  cover: '封面',
  subtitle: '字幕',
  dm: '弹幕',
} as const satisfies Record<DownloadResourceType, string>

export interface BaseDownloadResource<Type extends DownloadResourceType = DownloadResourceType> {
  type: Type
  /**
   * 文件名（带扩展名）
   */
  fullFilename: string
  /**
   * 下载源的信息
   */
  source: DownloadResourceMap[Type]
}

/**
 * 下载资源
 */
export type DownloadResource = BaseDownloadResource &
  (
    | {
        type: 'audio'
        source: DownloadResourceMap['audio']
      }
    | {
        type: 'video'
        source: DownloadResourceMap['video']
      }
    | {
        type: 'cover'
        source: DownloadResourceMap['cover']
      }
    | {
        type: 'dm'
        source: DownloadResourceMap['dm']
      }
    | {
        type: 'subtitle'
        source: DownloadResourceMap['subtitle']
      }
  )
