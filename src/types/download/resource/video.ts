import type { VideoQuality, DashStream, VideoCodecId } from '@ybgnb/bili-api'

/**
 * 视频
 */
export interface VideoDownloadResource<VQ extends VideoQuality = VideoQuality> {
  /** 视频质量 */
  videoQuality: VQ
  /** 视频编码 */
  videoCodec: VideoCodecId
  /** 视频 dash 流信息 */
  video: DashStream<VQ>
}
