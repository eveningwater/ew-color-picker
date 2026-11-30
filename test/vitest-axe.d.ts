// vitest-axe 0.1.0 只声明了旧版 Vi 命名空间，
// 这里为 Vitest 3 补充 toHaveNoViolations 的类型增强
import "vitest";

declare module "vitest" {
  interface Assertion<T = any> {
    toHaveNoViolations(): void;
  }

  interface AsymmetricMatchersContaining {
    toHaveNoViolations(): void;
  }
}
