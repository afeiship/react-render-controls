/**
 * 是否处于开发环境。开发期的告警只在这里生效，生产构建不会输出。
 */
export const isDev =
  typeof process !== 'undefined' && process.env?.NODE_ENV !== 'production';
