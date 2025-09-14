/**
 * HTTP 请求层面的错误（网络错误、超时、状态码超出2xx）
 */
export class BiliApiHttpError extends Error {
  constructor(
    public message: string,
    public status?: number, // HTTP 状态码（如 404）
    public code?: string, // 扩展错误码（如 "NETWORK_ERROR"）
    public rawError?: unknown, // 原始错误对象（用于调试）
  ) {
    super(message)
    this.name = 'BiliApiHttpError'
  }
}

/**
 * API 业务逻辑错误
 */
export class BiliApiBusinessError extends Error {
  constructor(
    public message: string,
    public code?: number, // 业务码 0：成功
    public data?: unknown, // 接口返回的完整数据
  ) {
    super(message)
    this.code = code ?? -1
    this.name = 'BiliApiBusinessError'
  }
}
