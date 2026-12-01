declare const __DEV__: boolean;

export const isBrowser = typeof window !== 'undefined';

// 读取宿主环境的 NODE_ENV：宿主打包器会把 process.env.NODE_ENV 整体替换成字符串字面量，
// 这里只引用这一个字面量，替换后不会再残留 process 引用；
// 没有注入 process 的纯浏览器环境访问会抛错，此时按开发环境兜底
const readNodeEnv = (): string | undefined => {
    try {
        return process.env.NODE_ENV;
    } catch (e) {
        return undefined;
    }
};

// 判断是否处于开发环境
// - UMD 产物：构建期把 __DEV__ 折叠成常量，直接返回该常量
// - ESM 产物：不注入 __DEV__，由宿主打包器替换 process.env.NODE_ENV 后在运行期判断
// - 直接消费源码（__DEV__、process 都缺失）：按开发环境处理
export const isDev = () => {
    if (typeof __DEV__ !== 'undefined') {
        return !!__DEV__;
    }
    const nodeEnv = readNodeEnv();
    return nodeEnv ? nodeEnv !== 'production' : true;
};

export const ua = isBrowser && navigator.userAgent.toLowerCase();

export const isMobile = ua && ua.match(/(iPhone|iPod|Android|ios)/i);

export let supportsPassive = false;
if (isBrowser) {
    const EventName = 'test-passive';
    try {
        const opts = {}
        Object.defineProperty(opts, 'passive', {
            get() {
                supportsPassive = true
            },
        }) // https://github.com/facebook/flow/issues/285
        window.addEventListener(EventName, () => { }, opts)
    } catch (error) {
        // 忽略错误，supportsPassive 保持为 false
    }
}