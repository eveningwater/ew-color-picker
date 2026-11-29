declare const __DEV__: boolean;

export const isBrowser = typeof window !== 'undefined';

// 判断是否处于开发环境，__DEV__ 未定义（如直接跑源码）时安全返回 false
export const isDev = () => typeof __DEV__ !== 'undefined' && !!__DEV__;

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