import type { VideoPart } from '@ybgnb/bili-api'

export const dmFileFormats = ['json', 'xml'] as const
export type DmFileFormat = (typeof dmFileFormats)[number]

/**
 * 弹幕
 */
export interface DMDownloadResource {
  /** 分 P 信息 */
  videoPart: VideoPart
  /** 弹幕文件格式 */
  format: DmFileFormat
}
