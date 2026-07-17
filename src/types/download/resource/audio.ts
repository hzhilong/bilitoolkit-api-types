import type { AudioQuality, DashStream } from '@ybgnb/bili-api'

/**
 * 音频
 */
export interface AudioDownloadResource<Q extends AudioQuality = AudioQuality> {
  /** 音频质量 */
  audioQuality: Q
  /** 音频 dash 流信息 */
  audio: DashStream<Q>
}
