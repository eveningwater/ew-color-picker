# 为 ew-color-picker 贡献

**中文 | [English](./CONTRIBUTING.md)**

感谢你愿意参与贡献。Bug 反馈、功能建议、文档修正、新插件和示例都欢迎提交。

- 仓库：https://github.com/eveningwater/ew-color-picker
- 问题反馈：https://github.com/eveningwater/ew-color-picker/issues
- 文档：https://eveningwater.github.io/ew-color-picker/

## 贡献方式

| 类型 | 位置 |
| --- | --- |
| Bug 反馈 | 提交 issue，并附最小复现 |
| 功能建议 | 先提交 issue 说明使用场景，再动手实现 |
| 文档 | 修改或补充 `docs/` 下的 Markdown |
| 新插件 | 在 `packages/` 下新增包并补充文档 |
| 示例 | 在 `examples/` 与文档中新增场景 |

涉及较大改动（新插件、API 调整、破坏性变更）时，请先开 issue 讨论方案，避免实现方向偏差。

## 环境要求

| 依赖 | 版本 |
| --- | --- |
| Node.js | `>= 20.19`（推荐 `>= 22.12`，`ew-solid-press` 文档站有此要求） |
| pnpm | `10.x` |
| Git | 较新版本即可 |

## 仓库结构

| 目录 | 说明 |
| --- | --- |
| `packages/` | 所有发布包：核心、工具、样式、插件与框架封装 |
| `packages/core` | 颜色状态、事件总线、挂载点与插件注册 |
| `packages/ew-color-picker` | 注册全部插件的聚合包 |
| `packages/style` | 样式文件（`index.css`、`input-number.css`） |
| `test/` | 跨包集成测试与 SSR 测试 |
| `examples/` | 预览服务使用的可运行示例 |
| `docs/` | 文档内容与旧版 VitePress 站点 |
| `docs/` | 文档站（`ew-solid-press` 配置、内容与主题） |
| `scripts/` | 构建、版本升级、开发服务与文档构建脚本 |
| `.github/workflows/` | CI、文档部署与 npm 发布流程 |

## 本地准备

```bash
git clone https://github.com/eveningwater/ew-color-picker.git
cd ew-color-picker
pnpm install
pnpm build:all
pnpm test:run
```

启动示例预览服务：

```bash
pnpm dev:preview
```

## 常用命令

| 命令 | 说明 |
| --- | --- |
| `pnpm build:all` | 构建全部包与样式 |
| `pnpm build` | 递归构建整个工作区（包、docs） |
| `pnpm test:run` | 完整运行一次测试（CI 使用） |
| `pnpm test` | 通过 `scripts/test.js` 运行测试 |
| `pnpm test:coverage` | 运行测试并生成覆盖率 |
| `pnpm test:watch` | 监听模式运行测试 |
| `pnpm test:ui` | 打开 Vitest UI |
| `pnpm dev:preview` | 启动示例预览服务 |
| `pnpm docs:dev` | 启动 `ew-solid-press` 文档站（端口 5277） |
| `pnpm docs:dev` | 启动旧版 VitePress 文档站 |
| `pnpm docs:build` | 构建两个文档站到 `gh-pages/` |
| `pnpm bump` | 升级工作区版本号 |

## 开发流程

1. Fork 仓库（有写权限可直接建分支）。
2. 从 `master` 切出语义清晰的分支，例如 `feat/gradient-presets`、`fix/panel-placement`、`docs/plugin-guide`。
3. 保持改动聚焦，不要在同一 PR 里混入无关重构。
4. 补充或更新测试：
   - 跨包行为：`test/`
   - 单包行为：`packages/<name>/test/`
5. 运行与 CI 一致的检查：

```bash
pnpm test:run
pnpm build
```

6. 提交、推送并向 `master` 发起 Pull Request，确保 `Test & Build` 与 `CodeRabbit` 两项检查通过。`master` 只接受 PR 合并，不再直接推送。

## 提交信息

使用 Conventional Commits，并带上简短 scope：

```text
feat(gradient): support repeating conic gradients
fix(core): clean up listeners after destroy
docs(guide): document panelMode presets
test(panel): cover outside-click closing
```

仓库现有提交也遵循这一风格，例如 `docs(nav): 指南 / API / 示例收成下拉`。标题尽量控制在 72 个字符以内，必要时在正文说明改动原因。

## 代码审查

所有 PR 由 CodeRabbit 自动审查，审查语言为中文，规则文件是 [.coderabbit.yaml](./.coderabbit.yaml)，重点覆盖 `@ew-color-picker/utils` 复用、SSR 安全、浮层边界、发布流程与双语文档。

- 出现 `major` 及以上问题的评论时，PR 会被要求修改；问题解决后自动通过。
- 在 PR 评论中使用 `@coderabbitai review` 重新审查，`@coderabbitai ignore` 让 bot 忽略该 PR，`@coderabbitai help` 查看可用命令。
- 提交前先跑 `pnpm test:run` 与 `pnpm build:all`，涉及浮层或主题时再跑 `pnpm test:e2e`，可减少返工。

维护者需在分支保护中把 `Test & Build` 与 `CodeRabbit` 设为必需检查，并禁止直接推送到 `master`。

## PR 自查清单

- [ ] 改动范围仅限当前 issue 或功能
- [ ] `pnpm test:run` 通过
- [ ] `pnpm build`（或 `pnpm build:all`）通过
- [ ] 新增行为有测试覆盖
- [ ] 面向用户的文档已同步更新中英文
- [ ] 未提交密钥、凭证或构建产物

## 编码约定

- 使用 TypeScript。发布包除非有充分理由，否则不新增运行时依赖。
- 核心保持框架无关；框架封装保持轻薄，只负责宿主元素与实例生命周期。
- 插件遵循统一契约：

```ts
export default class CustomPlugin {
  static pluginName = 'CustomPlugin'
  static applyOrder = ApplyOrder.Post

  constructor(public ewColorPicker: ewColorPicker) {}

  destroy() {
    // 清理 DOM 与事件监听
  }
}
```

- 在 `destroy()` 中释放 DOM、定时器和事件监听。
- 通过 `ewColorPicker.use(...)` 注册插件；插件之间存在依赖时注意 `applyOrder`。
- 示例与文档演示必须同时引入 `index.css` 和 `input-number.css`。
- 关注可访问性，测试中包含 `vitest-axe` 检查。
- 不要直接修改生成产物（`dist/`、`gh-pages/`、`docs/public/`）。

## 新增插件

1. 参考 `packages/box/`，在 `packages/<plugin-name>/` 下新建包。
2. 在 `src/index.ts` 实现插件，类型与模板可拆到独立文件。
3. 如需要样式，补充到 `packages/style`。
4. 在聚合包 `packages/ew-color-picker` 中注册新插件。
5. 在 `packages/<plugin-name>/test/` 添加测试。
6. 补充英文文档 `docs/content/en/plugins/<name>.md` 与中文文档 `docs/content/zh/plugins/<name>.md`，并加入 `docs/ew-solid-press.config.ts` 的侧栏。
7. 如果插件有可见 UI，在 `examples/` 中补充示例。

## 文档贡献

文档是 `docs/` 下的单一 `ew-solid-press` 站点：

- 内容位于 `docs/content/`：英文在 `docs/content/en/`，中文在 `docs/content/zh/`。
- 站点配置、导航与主题位于 `docs/ew-solid-press.config.ts`。
- 旧版 VitePress 站已删除，不要重新引入。
- `docs/public/` 会原样复制到构建产物，不要修改由脚本生成到其中的文件（如 `demo.html`）。

新增或重命名页面时：

1. 同步更新中英文 Markdown。
2. 把页面加入 `docs/ew-solid-press.config.ts` 中英文两种语言的导航/侧栏。
3. 本地验证：

```bash
pnpm docs:dev   # 站点：http://localhost:5277/
```

4. 提交 PR 前构建：

```bash
pnpm docs:build
```

`llms.txt` 与 `llms-full.txt` 会在文档构建时自动生成。文档改动推送到 `master` 后会触发 Docs workflow 并部署 `gh-pages`。

## 反馈 Bug

请附上：

- ew-color-picker 版本及引入的包
- 浏览器与操作系统
- 最小复现（HTML/TS 片段或 Playground 链接）
- 期望行为与实际行为
- 控制台报错（如有）

请勿在 issue 中粘贴密钥、token 或隐私数据。

## 仓库自动化

| 自动化 | 触发 | 说明 |
| --- | --- | --- |
| CodeRabbit | PR | 自动代码审查，`major` 及以上问题阻塞合并 |
| PR Title | PR | 校验标题符合 Conventional Commits，带 `skip-title-check` 标签可跳过 |
| Package Size Report | PR | 对比 base 与 head 的 gzip 体积并评论到 PR |
| CI / E2E | push、PR | `Test & Build` 与 `Playwright` 两个必需检查 |
| Publish | 创建 GitHub Release | 发布 npm（带 provenance）、部署文档、同步 Gitee |
| Nightly | 每天 00:00（GMT+8） | `packages` 等源码相对上次快照有变更时，才发布 `0.0.YYYYMMDD-<sha7>`（内嵌提交短 SHA）到 `nightly` dist-tag |

仓库 Secrets 需要 `NPM_TOKEN`（发布必需）与 `GITEE_TOKEN`（同步 Gitee，未配置时该步骤自动跳过）。

## 发布流程（维护者）

1. 所有改动通过 PR 合入 `master`，确认 `Test & Build` 与 `CodeRabbit` 通过。
2. 更新更新日志与对应版本的博客文章。
3. 执行 `node scripts/bump-version.js X.Y.Z` 更新工作区版本号（正式版会同时更新两份 README 的版本串）。
4. 执行 `pnpm release:check`（依赖校验、单元测试、构建、e2e 冒烟、产物与版本一致性），全部通过后再继续。
5. 在发布分支提交版本号、更新日志与新增的博客文章，向 `master` 提 PR（标题 `chore(release): X.Y.Z`），合并后再打 tag。
6. 推送与根 `package.json` 版本一致的 tag `vX.Y.Z`，然后用该 tag 发布 GitHub Release（正文使用更新日志）。
7. `Publish` workflow 由 Release 创建触发：校验 tag 在 `master` 上且与版本一致，把 tag 版本与提交注入包清单，运行单测、构建与 e2e 门禁，带 npm provenance 发布尚未发布的包；正式版随后部署文档并同步 Gitee。

### 预发布通道

带连字符的 tag 会发布到 `next` dist-tag，并跳过文档部署，因此可以先在小范围验证，再升级为 `latest`：

```bash
git checkout -b release/2.0.30-beta.1
node scripts/bump-version.js 2.0.30-beta.1
pnpm release:check
git add package.json packages README.md README.zh-CN.md docs/content
git commit -m "chore(release): 2.0.30-beta.1"
git push -u origin release/2.0.30-beta.1
# 合并 PR 后
git checkout master && git pull
git tag v2.0.30-beta.1 && git push origin v2.0.30-beta.1
gh release create v2.0.30-beta.1 --prerelease --title "v2.0.30-beta.1"
```

发布 Release 时勾选 “Set as a pre-release”（tag 含 `-` 也会自动识别）。预发布只把 tag 同步到 Gitee，不部署文档，`master` 保持不变。

注意：更新日志、博客等文档改动合入 `master` 就会触发文档部署。如果不想在 beta 验证前上线这些内容，把文档改动与正式版一起合并。

安装并验证：

```bash
pnpm add @ew-color-picker/theme@next
npm view @ew-color-picker/theme dist-tags
```

确认无误后，改为正式版本并推送正式 tag，再同样创建 Release；此时发布到 `latest` 并部署文档：

```bash
git checkout -b release/2.0.30
node scripts/bump-version.js 2.0.30
pnpm release:check
git add package.json packages README.md README.zh-CN.md docs/content
git commit -m "chore(release): 2.0.30"
git push -u origin release/2.0.30
# 合并 PR 后
git checkout master && git pull
git tag v2.0.30 && git push origin v2.0.30
gh release create v2.0.30 --title "v2.0.30" --notes-file /tmp/release-notes.md
```

创建 Release 前，把该版本的更新日志写到临时文件 `/tmp/release-notes.md`，避免把说明文件提交进仓库。

预发布升级不会改动 `README.md` / `README.zh-CN.md`，它们始终展示最新稳定版。

需要试最新代码时不必发版：每天 00:00 会在源码有变更时把当天快照发到 `nightly`，用 `pnpm add @ew-color-picker/theme@nightly` 安装；没有变更的那天不会产生新版本。

## 许可证

提交贡献即表示你同意贡献内容按 [MIT License](./LICENSE) 授权。