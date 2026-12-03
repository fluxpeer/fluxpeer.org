<script>
  import { t } from '../i18n.js'
  import { Terminal, Router, GitFork, Smartphone, Monitor, LayoutDashboard, Download as DownloadIcon } from '@lucide/svelte'
  let { lang } = $props()
  const tr = (k) => t(lang, k)

  const BETA_TAG = 'v0.9.0-beta.2'

  const items = [
    {
      icon: Terminal,
      t: 'dl.cli.t',
      d: 'dl.cli.d',
      link: 'dl.cli.link',
      href: 'https://github.com/fluxpeer/fluxpeer',
      release: `https://github.com/fluxpeer/fluxpeer/releases/tag/${BETA_TAG}`,
    },
    {
      icon: Monitor,
      t: 'dl.desktop.t',
      d: 'dl.desktop.d',
      link: 'dl.desktop.link',
      href: 'https://github.com/fluxpeer/fluxpeer-desktop',
      release: `https://github.com/fluxpeer/fluxpeer-desktop/releases/tag/${BETA_TAG}`,
    },
    {
      icon: LayoutDashboard,
      t: 'dl.admin.t',
      d: 'dl.admin.d',
      link: 'dl.admin.link',
      href: 'https://github.com/fluxpeer/fluxpeer-admin',
      release: `https://github.com/fluxpeer/fluxpeer-admin/releases/tag/${BETA_TAG}`,
    },
    {
      icon: Smartphone,
      t: 'dl.mobile.t',
      d: 'dl.mobile.d',
      link: 'dl.mobile.link',
      href: 'https://github.com/fluxpeer/fluxpeer-app',
      release: `https://github.com/fluxpeer/fluxpeer-app/releases/tag/${BETA_TAG}`,
    },
    {
      icon: Router,
      t: 'dl.openwrt.t',
      d: 'dl.openwrt.d',
      link: 'dl.openwrt.link',
      href: 'https://github.com/fluxpeer/fluxpeer-openwrt',
      release: null,
    },
  ]
</script>

<section class="mx-auto max-w-4xl px-5 py-16">
  <h1 class="text-3xl font-bold">{tr('dl.title')}</h1>
  <p class="mt-2 text-muted">{tr('dl.subtitle')}</p>

  <div class="mt-8 space-y-4">
    {#each items as it}
      <div class="rounded-xl border border-line bg-surface p-6 flex flex-col gap-4 sm:flex-row sm:items-start">
        <it.icon size={24} class="text-brand-strong mt-1 shrink-0" />
        <div class="flex-1">
          <h3 class="font-semibold">{tr(it.t)}</h3>
          <p class="mt-1 text-sm text-muted">{tr(it.d)}</p>
          <a href={it.href} target="_blank" rel="noreferrer" class="mt-3 inline-flex items-center gap-1.5 text-sm text-brand-strong hover:text-accent">
            <GitFork size={15} /> {tr(it.link)}
          </a>
        </div>
        {#if it.release}
          <a
            href={it.release}
            target="_blank"
            rel="noreferrer"
            class="inline-flex items-center gap-1.5 text-xs font-medium text-white bg-brand hover:bg-brand-strong rounded-full px-3 py-1.5 self-start sm:self-center transition"
          >
            <DownloadIcon size={13} /> {BETA_TAG}
          </a>
        {:else}
          <a href={it.href} target="_blank" rel="noreferrer" class="text-xs text-warn border border-warn/40 rounded-full px-2.5 py-1 self-start sm:self-center hover:bg-warn/10">
            {tr('dl.viewSource')}
          </a>
        {/if}
      </div>
    {/each}
  </div>
  <p class="mt-4 text-sm text-muted">{tr('dl.binSoon')}</p>
</section>
