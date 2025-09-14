/**
 * 窗口相关的API
 */
export interface ToolkitWindowApi {
  /**
   * 最小化窗口
   */
  minimize(): Promise<void>

  /**
   * 最大化窗口
   * @param max 最大化/取消最大化
   */
  maximize(max: boolean): Promise<void>

  /**
   * 关闭窗口
   */
  close(): Promise<void>
}
