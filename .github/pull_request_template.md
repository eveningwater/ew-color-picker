## 变更说明 / Summary

<!-- 这个 PR 解决什么问题？关联 issue 请写 Closes #123 -->

## 变更类型 / Type

- [ ] feat：新功能或新插件
- [ ] fix：缺陷修复
- [ ] docs：文档
- [ ] refactor / perf：重构或性能
- [ ] test / ci / chore：测试、流水线或杂项

## 自查清单 / Checklist

- [ ] 改动聚焦，只覆盖当前 issue 或功能
- [ ] 复用了 `@ew-color-picker/utils`（类型判断、DOM/事件、浮层定位、颜色转换、存储等），没有重复实现
- [ ] `pnpm test:run` 通过
- [ ] `pnpm build:all` 通过
- [ ] 新增行为有单测；浮层、主题等可见行为有 e2e 覆盖
- [ ] 用户可见的文档已同步中英文
- [ ] 未提交 `dist/`、`gh-pages/`、`playwright-report/` 等生成产物
- [ ] 非发布 PR 未改动版本号与 README 版本串

## 发布影响 / Release impact

- [ ] 不涉及发布
- [ ] 需要新版本（请说明是否破坏性变更及迁移方式）

<!-- CodeRabbit 会自动审查本 PR；需要重审时评论 @coderabbitai review，想跳过时评论 @coderabbitai ignore -->