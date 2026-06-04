import type { BiliApiClientConfig, BiliApiMethod, AbortSignalId, ApiProxyContext } from './bili-api-invoke.js'

/**
 * bili API
 */
export interface ToolkitBiliApi {
  /**
   * 创建接口请求的客户端
   * @description 用于后续主线程发起bili接口请求（可操作多用户）
   */
  createBiliClient(config?: Partial<Omit<BiliApiClientConfig, 'id'>>): Promise<BiliApiClientConfig>

  /**
   * 调用 bili-api 方法（由主线程发起请求，所以可以操作多用户）
   * @param context         api 代理的上下文
   * @param apiInvokePath   api 调用路径（可传入服务方法 client.xxxService.xxx 或者基础请求方法 client.api.xxx，不包含'client.'，
   *  这里的类型只是方便自动提示，实际传入请使用库 bilitoolkit-api-runtime 的 createBiliApiProxy().xxx.xxx ）
   * @param args            api 方法参数
   * @description           建议使用 bilitoolkit-api-runtime 包装的方法 createBiliClient 创建客户端后以函数式调用接口。
   * @example await api(null, c.user.getUserCards, 22)
   */
  invokeBiliApi<AM extends BiliApiMethod>(
    context: ApiProxyContext,
    apiInvokePath: AM,
    ...args: Parameters<AM>
  ): Promise<Awaited<ReturnType<AM>>>

  /**
   * 终止 bili-api 请求
   * @param abortSignalId   终止信号 ID
   */
  abortBiliApi(abortSignalId: AbortSignalId): Promise<void>
}
