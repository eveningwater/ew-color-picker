import { For, Show } from 'solid-js'
import { useDocs } from 'ew-solid-press/runtime'

/** 页脚：message 允许 HTML，保持与 VitePress 的富文本页脚一致 */
export const Footer = () => {
  const docs = useDocs()
  const footer = () => docs.themeConfig.footer
  const links = () => footer()?.links ?? []

  return (
    <footer class="ew-doc-footer">
      <div class="ew-doc-footer__inner">
        <p innerHTML={footer()?.message ?? `${docs.config.title} · Built with ew-solid-press`} />
        <Show when={footer()?.copyright}>
          <p class="ew-doc-footer__copy">{footer()?.copyright}</p>
        </Show>
        <Show when={links().length}>
          <div class="ew-doc-footer__links">
            <span class="ew-doc-footer__links-label">{docs.t('links')}</span>
            <For each={links()}>
              {item => (
                <a href={item.link} target="_blank" rel="noreferrer">
                  {item.text}
                </a>
              )}
            </For>
          </div>
        </Show>
      </div>
    </footer>
  )
}