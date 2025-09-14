/**
 * 哔哩接口请求
 */
export interface BiliApiRequest {
  // post 请求自动添加csrf参数 默认true
  csrf?: string;
}

/**
 * 哔哩接口响应
 */
export interface BiliApiResponse<D = object> {
  code: number;
  ttl: number;
  message: string;
  data: D;
}
