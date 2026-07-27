/* eslint-disable @typescript-eslint/no-explicit-any */

/**
 * 任务配置结构定义（用于描述用户可填写的字段）
 */
export interface TaskConfigSchema<T extends readonly TaskConfigField[] = any> {
  fields: T
}

/**
 * 单个配置字段定义
 */
export interface TaskConfigField<Name extends string = string> {
  /** 字段唯一标识（对应 config 中的 key） */
  name: Name

  /** 字段显示名称 */
  label: string

  /**
   * 字段类型
   * 为 'user'：值仍然为 UserInfoWithCookie[]
   */
  type: 'user' | 'users' | 'input' | 'textarea' | 'number' | 'select' | 'checkbox' | 'switch'

  /** 是否必填 */
  required?: boolean

  /** 默认值 */
  default?: any

  /** 可选项（用于 select 等） */
  options?: { label: string; value: any }[]

  /** 字段描述（用于提示） */
  description?: string

  /** 验证的正则 */
  regex?: string
}

/** 根据字段定义数组推导出配置对象类型（以 name 为 key 的联合类型） */
export type InferConfig<T extends readonly TaskConfigField[]> = {
  [K in T[number]['name']]: any
}
