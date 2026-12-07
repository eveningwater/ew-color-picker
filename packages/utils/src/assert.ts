type ConsoleKey = keyof Pick<Console, 'warn' | 'error' | 'log'>;
const assertLists: ConsoleKey[] = ['warn', 'error', 'log'];

import { isDev } from './env';
import { isString } from './type';

// 样式配置
const STYLES = {
  log: {
    icon: '📝',
    color: '#4CAF50',
    bgColor: '#E8F5E8',
    borderColor: '#4CAF50'
  },
  warn: {
    icon: '⚠️',
    color: '#FF9800',
    bgColor: '#FFF3E0',
    borderColor: '#FF9800'
  },
  error: {
    icon: '❌',
    color: '#F44336',
    bgColor: '#FFEBEE',
    borderColor: '#F44336'
  }
} as const;

// 样式内容
const styleCss = (type: ConsoleKey): string => {
  const style = STYLES[type];
  return `color: ${style.color}; background: ${style.bgColor}; padding: 2px 6px; border-radius: 4px; border-left: 3px solid ${style.borderColor}; font-weight: bold;`;
};

// 拼接带样式的日志参数，head 为图标、前缀、时间戳等头部内容
const formatArgs = (type: ConsoleKey, head: string, args: any[]): any[] => {
  // 检查第一个参数是否已经包含 %c（表示已经有自定义样式）
  const firstArg = args[0];
  const hasCustomStyle = isString(firstArg) && firstArg.includes('%c');

  if (hasCustomStyle) {
    // 如果已经有自定义样式，只添加头部，不添加我们的样式
    return [`${head} ${firstArg}`, ...args.slice(1)];
  } else {
    // 否则使用我们的默认样式
    return [`%c${head}`, styleCss(type), ...args];
  }
};

// 格式化消息
const formatMessage = (type: ConsoleKey, ...args: any[]): any[] => {
  const head = `${STYLES[type].icon} [ewColorPicker ${type.toUpperCase()}] ${new Date().toLocaleTimeString()}`;
  return formatArgs(type, head, args);
};

type AssertRes = {
    [k in ConsoleKey]: <T>(...v: T[]) => void;
};

const noop = () => { };

const assertObj: AssertRes = {
    log: noop,
    warn: noop,
    error: noop
};

// 为每个方法添加样式，只在开发环境中启用
assertLists.forEach(key => {
  assertObj[key] = <T>(...v: T[]) => {
    if (isDev()) {
      const formattedArgs = formatMessage(key, ...v);
      console[key](...formattedArgs);
    }
  };
});

export const warn = assertObj.warn;
export const error = assertObj.error;
export const log = assertObj.log;

export type ewConsoleLoggerOptions = {
  /** 日志前缀，默认不显示 / Log prefix, hidden by default */
  prefix?: string;
  /** 是否追加时间戳，默认 true / Append a timestamp, defaults to true */
  timestamp?: boolean;
  /** 是否只在开发环境输出，默认 true；传 false 时由调用方自行控制 / Log in development only, defaults to true; pass false to control it yourself */
  dev?: boolean;
};

export type ewConsoleLogger = {
  [k in ConsoleKey]: <T>(...v: T[]) => void;
};

// 创建带图标与颜色的日志方法，前缀可定制，便于其他库复用同一套日志样式
export const createConsoleLogger = (
  options: ewConsoleLoggerOptions = {}
): ewConsoleLogger => {
  const { prefix, timestamp = true, dev = true } = options;
  const logger = {} as ewConsoleLogger;
  assertLists.forEach(key => {
    logger[key] = <T>(...v: T[]) => {
      // 使用 isDev() 兼容直接消费源码、__DEV__ 未定义的环境
      if (dev && !isDev()) {
        return;
      }
      const head = [
        STYLES[key].icon,
        prefix ? `[${prefix}]` : '',
        key.toUpperCase(),
        timestamp ? new Date().toLocaleTimeString() : ''
      ]
        .filter(Boolean)
        .join(' ');
      console[key](...formatArgs(key, head, v));
    };
  });
  return logger;
};

// 简单的断言函数
export const assert = (condition: boolean, message?: string): void => {
  if (!condition) {
    throw new Error(message || 'Assertion failed');
  }
};