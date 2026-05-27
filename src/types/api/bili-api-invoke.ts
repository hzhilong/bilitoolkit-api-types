import { type AnyFn, BaseApi, BaseService, BiliClient, type BiliClientConfig, type FunctionKeys } from '@ybgnb/bili-api'

/**
 * bili-api 客户端配置（用于主进程代理发起 bili-api ）
 */
export interface BiliApiClientConfig extends Omit<BiliClientConfig, 'logging' | 'logLevel'> {
  id: string
  // 请求头的 referer
  referer: string
}

/**
 * bili-api 接口方法（用于主进程代理发起 bili-api ）
 */
export type BiliApiMethod = {
  [K in keyof BiliClient]: BiliClient[K] extends BaseService | BaseApi
    ? BiliClient[K][FunctionKeys<BiliClient[K]>]
    : never
}[keyof BiliClient]

/**
 * bili-api 的层级代理对象类型（用于主进程创建代理，保留类→方法的嵌套结构）
 * 例如：const proxy: BiliApiProxy = { UserService: { getUser: ... } }
 */
export type BiliApiProxy = {
  [K in keyof BiliClient]: BiliClient[K] extends BaseService | BaseApi
    ? {
        [M in keyof BiliClient[K] as BiliClient[K][M] extends AnyFn ? M : never]: BiliClient[K][M] extends (
          ...args: infer P
        ) => infer R
          ? (...args: P) => R
          : never
      }
    : never
}

/**
 * api 代理的上下文
 */
export interface ApiProxyContext {
  /** 由createBiliClient创建的客户端id */
  clientId: string
  /** 中止信号（自己传一个唯一ID） */
  abortSignalId?: AbortSignalId
}

/**
 * api 终止信号
 */
export type AbortSignalId = string
