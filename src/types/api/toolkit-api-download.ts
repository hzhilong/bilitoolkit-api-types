import type { DownloadTask } from '../download/task.js'
import type { PageParams, PageResult } from 'bilitoolkit-ui'

/**
 * 下载相关的API
 */
export interface ToolkitDownloadApi {
  /**
   * 创建下载任务
   */
  create(options: DownloadCreateOptions): Promise<DownloadTask>

  /**
   * 获取下载任务
   */
  get(id: number): Promise<DownloadTask | null>

  /**
   * 暂停下载任务
   */
  pause(id: number): Promise<void>
  /**
   * 暂停所有下载任务
   */
  pauseAll(): Promise<void>

  /**
   * 恢复下载任务
   */
  resume(id: number): Promise<void>
  /**
   * 恢复所有下载任务
   */
  resumeAll(): Promise<void>

  /**
   * 取消下载任务
   */
  cancel(id: number): Promise<void>

  /**
   * 移除下载任务
   */
  remove(
    id: number,
    options?: {
      deleteFiles?: boolean
    },
  ): Promise<void>

  /**
   * 获取下载任务的分页信息
   */
  fetchPage(pageParams: PageParams, filter: DownloadTaskFilters): Promise<PageResult<DownloadTask>>

  /**
   * 监听下载任务的更新（不包含移除和新建）
   * @return 解绑函数
   */
  onUpdated(callback: (task: DownloadTask) => void): Promise<() => void>

  /**
   * 打开文件夹
   */
  openFolder(id: number, videoIndex: number, partIndex: number): Promise<void>
}

/**
 * 下载任务的创建选项
 */
export type DownloadCreateOptions = Pick<DownloadTask, 'title' | 'videos' | 'userCookie' | 'settings'>

/**
 * 下载任务过滤条件
 */
export type DownloadTaskFilters = Partial<Pick<DownloadTask, 'status' | 'title'>>
