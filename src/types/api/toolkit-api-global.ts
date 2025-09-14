import { BizResult } from "@ybgnb/utils";

/**
 * 全局数据的API（同窗口）
 * _get开头的是通过具体名称获取，其他get开头的都是直接获取具体的数据
 */
export interface ToolkitGlobalDataApi {
  /**
   * 获取应用全局数据
   * @param name      数据名称
   * @param timeout   超时处理
   * @param args      参数
   */
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  _getData(name: string, timeout: boolean, ...args: any[]): Promise<unknown>;

  /**
   * 获取插件全局数据
   * @param pluginId  插件id
   * @param name      数据名称
   * @param timeout   超时处理
   * @param args      参数
   */
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  _getPluginData(pluginId: string, name: string, timeout: boolean, ...args: any[]): Promise<unknown>;

  /**
   * 注册全局数据
   * @param name
   * @param getFn
   */
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  register(name: string, getFn: (...args: any[]) => Promise<BizResult<any>>): Promise<void>;
}
