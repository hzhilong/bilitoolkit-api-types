import type { UserCookie } from '@ybgnb/bili-api'
import type { DownloadVideo } from './item.js'

/**
 * 下载任务
 */
export interface DownloadTask {
  /** 任务id */
  id: number
  /** 任务标题 */
  title: string
  /** 下载的视频项 */
  videos: DownloadVideo[]
  /** 任务状态 */
  status: DownloadTaskStatus
  /** 任务进度 */
  progress?: DownloadTaskProgress
  /** 任务结果 */
  result?: DownloadTaskResult
  /** 错误信息 */
  error?: string
  /** 创建时间戳（秒级） */
  createdAt: number
  /** 更新时间戳（秒级） */
  updatedAt?: number
  /** 用户 cookie */
  userCookie: UserCookie
  /** 下载设置 */
  settings?: DownloadSettings
}

/**
 * 下载任务的状态映射
 */
export const downloadTaskStatusMap = {
  pending: '等待中',
  downloading: '下载中',
  paused: '已暂停',
  merging: '合并中',
  completed: '已完成',
  failed: '失败',
  canceled: '已取消',
} as const

/**
 * 下载任务的状态
 */
export type DownloadTaskStatus = keyof typeof downloadTaskStatusMap

/**
 * 下载任务的进度
 */
export interface DownloadTaskProgress {
  /** 总的字节数 */
  totalBytes: number
  /** 已下载的字节数 */
  completedBytes: number
  /** 进度（0~100） */
  percent: number
  /** 下载速度（KBps） */
  speedKBps: number
  /** 当前下载项（从 1 开始） */
  currentItem: number
}

/**
 * 下载结果
 */
export interface DownloadTaskResult {
  /** 总文件大小 Bytes */
  totalBytes: number
}

/**
 * 下载设置
 */
export interface DownloadSettings {
  /** 自动合并下载的音频和视频 */
  autoMerge?: boolean
  /** 当下载链接失效时，自动尝试重新解析资源地址，获取有效链接继续下载 */
  autoReparseOnUrlExpired?: boolean
}
