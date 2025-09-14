/**
 * 数据库相关的API（当前插件所属的数据库）
 */
export interface ToolkitDBApi {
  /**
   * 判断是否存在该文档
   * @param id 文档id
   */
  has(id: string): Promise<boolean>

  /**
   * 读取文档
   * @param  id 文档id
   */
  read(id: string): Promise<object>

  /**
   * 初始化文档
   * @param id    文档id
   * @param defaultData  文档默认内容
   */
  init(id: string, defaultData: object): Promise<object>

  /**
   * 批量读取文档
   * @param  idPrefix 文档id前缀，为空则获取所有
   */
  bulkRead(idPrefix?: string): Promise<object[]>

  /**
   * 写入文档
   * @param  id 文档id
   * @param data 文档内容
   */
  write(id: string, data: object): Promise<void>

  /**
   * 批量写入文档
   * @param docs 文档
   */
  bulkWrite(docs: { id: string; data: object }[]): Promise<void>

  /**
   * 删除文档
   * @param  id 文档id
   */
  delete(id: string): Promise<void>

  /**
   * 批量删除文档
   * @param idPrefix 文档id前缀，为空则删除所有
   */
  bulkDelete(idPrefix?: string): Promise<string[]>
}
