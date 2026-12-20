<script>
  import { t } from '../i18n.js'
  import { docs } from '../docs.js'
  let { lang, route } = $props()
  const tr = (k) => t(lang, k)

  const groups = [
    {
      label: 'docs.usage',
      items: [
        ['quickstart', 'docs.usage.quickstart'],
        ['install', 'docs.usage.install'],
        ['join', 'docs.usage.join'],
        ['cli', 'docs.usage.cli'],
        ['openwrt', 'docs.usage.openwrt'],
        ['exit', 'docs.usage.exit'],
        ['selfhost', 'docs.usage.selfhost'],
        ['security', 'docs.usage.security'],
      ],
    },
    {
      label: 'docs.dev',
      items: [
        ['arch', 'docs.dev.arch'],
        ['protocol', 'docs.dev.protocol'],
        ['build', 'docs.dev.build'],
        ['api', 'docs.dev.api'],
        ['sdk', 'docs.dev.sdk'],
        ['contrib', 'docs.dev.contrib'],
      ],
    },
  ]

  const parts = $derived(route.split('/').filter(Boolean))
  const slug = $derived(parts[2] || 'quickstart')
  const titleKey = $derived(
    groups.flatMap((g) => g.items).find(([s]) => s === slug)?.[1] || 'docs.usage.quickstart',
  )
  const content = $derived(docs[lang]?.[slug] || docs.en?.[slug] || tr('docs.placeholder'))
</script>

<div class="mx-auto max-w-6xl px-5 py-10 grid md:grid-cols-[15rem_1fr] gap-8">
  <!-- Sidebar -->
  <aside class="md:sticky md:top-20 self-start rounded-[10px] border border-line-nav bg-nav p-4">
    <h1 class="text-[17px] font-semibold text-fg mb-4">{tr('docs.title')}</h1>
    {#each groups as g}
      <div class="mb-5 last:mb-0">
        <div class="text-xs uppercase tracking-wide text-muted font-semibold mb-2">{tr(g.label)}</div>
        <ul class="space-y-1">
          {#each g.items as [s, k]}
            <li>
              <a
                href={`#/docs/${g.label === 'docs.usage' ? 'usage' : 'dev'}/${s}`}
                class="block rounded-lg px-2.5 py-1.5 text-sm transition-colors {slug === s ? 'bg-selected font-medium text-fg' : 'text-muted hover:bg-surface hover:text-fg'}"
              >{tr(k)}</a>
            </li>
          {/each}
        </ul>
      </div>
    {/each}
  </aside>

  <!-- Content -->
  <article class="min-w-0">
    <h1 class="text-3xl font-semibold text-fg">{tr(titleKey)}</h1>
    <div class="docs-content mt-6 rounded-[10px] border border-line bg-card p-6 text-muted">
      {@html content}
    </div>
  </article>
</div>
