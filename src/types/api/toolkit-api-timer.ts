/**
 * 定时器类型：延迟/间隔
 */
export type TimerType = 'delay' | 'interval'

/**
 * 定时器 ID
 */
export type TimerId = string

/**
 * 定时器选项
 */
export interface TimerOptions {
  /** 定时器 ID，请自己生成ID，至少在自己环境的是唯一 */
  timerId: TimerId
  /** 定时器类型 */
  type: TimerType
  /** 持续时间/间隔时间 ms */
  duration: number
  /** 问询的超时时间，默认 500ms */
  ackTimeout?: number
}

/**
 * 定时器回调
 */
export interface TimerCallback {
  /**
   * 定时器触发监听器
   * @return 是否成功确认本次触发请求。
   * 返回 false 表示当前渲染进程不可继续处理该定时器，主进程应取消该定时器。
   */
  onTrigger: () => Promise<boolean>
}

/**
 * 定时器 API（不能保证精确时间）
 */
export interface ToolkitTimerApi {
  /**
   * 注册定时器
   * @param options   定时器选项
   * @param callback  定时器回调
   */
  register(options: TimerOptions, callback: TimerCallback): Promise<void>

  /**
   * 取消定时器
   * @param timerId
   */
  cancel(timerId: TimerId): Promise<void>
}
