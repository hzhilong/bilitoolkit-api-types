import type { VideoQuality, DashStream } from '@ybgnb/bili-api'

/**
 * 视频
 */
export interface VideoDownloadResource<VQ extends VideoQuality = VideoQuality> {
  /** 视频质量 */
  videoQuality: VQ
  /** 视频 dash 流信息 */
  video: DashStream<VQ>
}
