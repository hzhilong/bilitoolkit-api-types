import type { VideoStat, VideoOwner, VideoZoneV2Id } from '@ybgnb/bili-api'

/**
 * 视频信息快照
 */
export interface VideoInfoSnapshot {
  /** 稿件 bvid */
  bvid: string

  /** 稿件 avid */
  aid: number

  /**
   * 分区 tid
   * @see 详情见[视频分区一览]
   */
  tid: number
  /**
   * 分区 tid (v2)
   */
  tid_v2: VideoZoneV2Id

  /** 稿件封面图片 URL */
  pic: string

  /** 稿件标题 */
  title: string

  /** 稿件发布时间（秒级时间戳） */
  pubdate: number

  /** 视频简介 */
  desc: string

  /** 稿件总时长（所有分P，单位：秒） */
  duration: number

  /** 视频 UP 主信息 */
  owner: VideoOwner

  /** 视频状态数（播放、点赞等） */
  stat: Omit<VideoStat, 'dislike'>
}

/**
 * 视频分P信息快照
 */
export interface VideoPartSnapshot {
  /** 分 P cid */
  cid: number
  /** 分 P 序号（从 1 开始） */
  page: number
  /** 分 P 标题 */
  part: string
  /** 分 P 持续时间（单位：秒） */
  duration: number
  /** 分P封面 */
  first_frame: string
}
