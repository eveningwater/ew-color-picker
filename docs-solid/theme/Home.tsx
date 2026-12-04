import { For, Show } from 'solid-js'
import { Dynamic } from 'solid-js/web'
import { DocContent, PageMeta, localeLink, useDocs, withBase } from 'ew-solid-press/runtime'
import type { DocsPageModule, RouteRecord } from 'ew-solid-press'

interface HeroAction {
  text: string
  link: string
  theme?: 'brand' | 'alt' | 'primary' | 'secondary' | 'ghost'
}

interface Hero {
  name?: string
  text?: string
  tagline?: string
  image?: { src: string; alt?: string }
  actions?: HeroAction[]
}

interface Feature {
  icon?: string
  title: string
  details: string
}

const actionTheme = (theme: HeroAction['theme']): string => {
  if (theme === 'brand') return 'primary'
  if (theme === 'alt') return 'secondary'
  return theme ?? 'primary'
}

export const Home = (props: { route: RouteRecord; mod: DocsPageModule }) => {
  const docs = useDocs()
  const hero = () => (props.route.meta?.hero as Hero | undefined) ?? {}
  const features = () => (props.route.meta?.features as Feature[] | undefined) ?? []

  return (
    <div class="ew-doc-home">
      <PageMeta title={docs.config.title} description={docs.config.description} />
      <section class="ew-doc-hero">
        <div class="ew-doc-hero__content">
          <Show when={hero().tagline}>
            <p class="ew-doc-hero__tagline">{hero().tagline}</p>
          </Show>
          <h1 class="ew-doc-hero__name">{hero().name ?? docs.config.title}</h1>
          <Show when={hero().text ?? docs.config.description}>
            <p class="ew-doc-hero__text">{hero().text ?? docs.config.description}</p>
          </Show>
          <Show when={hero().actions?.length}>
            <div class="ew-doc-hero__actions">
              <For each={hero().actions}>
                {action => (
                  <a
                    class={`ew-doc-btn ew-doc-btn--${actionTheme(action.theme)}`}
                    href={
                      action.link.startsWith('http')
                        ? action.link
                        : withBase(docs.config.base, localeLink(action.link, docs.localeBase, docs.config.locales))
                    }
                  >
                    {action.text}
                  </a>
                )}
              </For>
            </div>
          </Show>
        </div>
        <Show when={hero().image?.src}>
          <div class="ew-doc-hero__image">
            <img src={withBase(docs.config.base, hero().image!.src)} alt={hero().image?.alt ?? ''} />
          </div>
        </Show>
      </section>
      <Show when={features().length}>
        <section class="ew-doc-features">
          <For each={features()}>
            {feature => (
              <div class="ew-doc-feature">
                <Show when={feature.icon}>
                  <span class="ew-doc-feature__icon" aria-hidden="true">{feature.icon}</span>
                </Show>
                <h2>{feature.title}</h2>
                <p>{feature.details}</p>
              </div>
            )}
          </For>
        </section>
      </Show>
      <section class="ew-doc-home__content">
        <Show when={props.mod.blocks} fallback={<Dynamic component={props.mod.default} />}>
          <DocContent blocks={props.mod.blocks!} />
        </Show>
      </section>
    </div>
  )
}