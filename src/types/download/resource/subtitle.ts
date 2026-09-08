import type { PlayerSubtitleItem } from '@ybgnb/bili-api'

export const subtitleFileFormats = ['json', 'srt'] as const

export type SubtitleFileFormat = (typeof subtitleFileFormats)[number]

/**
 * 字幕
 */
export interface SubtitleDownloadResource {
  /** 字幕信息 */
  subtitleItem: PlayerSubtitleItem
  /** 字幕文件格式 */
  format: SubtitleFileFormat
}
