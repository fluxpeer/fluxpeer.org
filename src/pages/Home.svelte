<script>
  import { t } from '../i18n.js'
  import { Network, Waypoints, Server, Terminal, Router, Cpu, Boxes, Gauge, MonitorSmartphone, Split, Shuffle, ExternalLink, ShieldCheck, Lock, KeyRound } from '@lucide/svelte'
  let { lang } = $props()
  const tr = (k) => t(lang, k)

  const why = [
    { icon: Network, t: 'why.mesh.t', d: 'why.mesh.d' },
    { icon: Waypoints, t: 'why.anticensor.t', d: 'why.anticensor.d' },
    { icon: Server, t: 'why.selfhost.t', d: 'why.selfhost.d' },
  ]
  const caps = [
    { icon: Waypoints, t: 'caps.nat.t', d: 'caps.nat.d' },
    { icon: Gauge, t: 'caps.perf.t', d: 'caps.perf.d' },
    { icon: MonitorSmartphone, t: 'caps.cross.t', d: 'caps.cross.d' },
    { icon: Split, t: 'caps.exit.t', d: 'caps.exit.d' },
    { icon: Shuffle, t: 'caps.relay.t', d: 'caps.relay.d' },
    { icon: Network, t: 'caps.subnet.t', d: 'caps.subnet.d' },
  ]
  const stack = [
    { icon: Terminal, k: 'stack.cli' },
    { icon: Router, k: 'stack.openwrt' },
    { icon: Cpu, k: 'stack.engine' },
    { icon: Boxes, k: 'stack.sdk' },
  ]
  const security = [
    { icon: ShieldCheck, t: 'security.links.t', d: 'security.links.d' },
    { icon: Lock, t: 'security.e2e.t', d: 'security.e2e.d' },
    { icon: KeyRound, t: 'security.auth.t', d: 'security.auth.d' },
  ]
  const family = [
    { name: 'sylvode.org', k: 'eco.sylvode', href: 'https://sylvode.org' },
    { name: 'fluxpeer', k: 'eco.fluxpeer', href: '#/', current: true },
    { name: 'docs.sylvode.org', k: 'eco.docs', href: 'https://docs.sylvode.org' },
    { name: 'ramflux', k: 'eco.ramflux', href: 'https://ramflux.org' },
  ]
</script>

<!-- Hero -->
<section class="hero-glow">
  <div class="mx-auto max-w-6xl px-5 pt-20 pb-16 text-center">
    <span class="inline-block rounded-lg border border-line-strong bg-surface px-3 py-1 text-xs font-medium text-fg mb-6">{tr('hero.badge')}</span>
    <h1 class="mx-auto max-w-3xl whitespace-pre-line text-3xl sm:text-5xl font-semibold tracking-tight text-fg leading-tight">{tr('hero.title')}</h1>
    <p class="mt-5 max-w-2xl mx-auto text-base sm:text-lg text-muted leading-relaxed">{tr('hero.subtitle')}</p>
    <div class="mt-9 flex flex-wrap items-center justify-center gap-3">
      <a href="#/download" class="rounded-lg bg-primary hover:bg-primary-hover text-on-primary px-5 py-2.5 text-sm font-medium transition-colors">{tr('hero.ctaDownload')}</a>
      <a href="#/docs" class="rounded-lg border border-line-strong bg-card hover:bg-selected text-fg px-5 py-2.5 text-sm font-medium transition-colors">{tr('hero.ctaDocs')}</a>
    </div>
  </div>
</section>

<!-- Why -->
<section class="mx-auto max-w-6xl px-5 py-16">
  <h2 class="text-2xl font-semibold text-fg mb-8">{tr('why.title')}</h2>
  <div class="grid md:grid-cols-3 gap-5">
    {#each why as f}
      <div class="rounded-[10px] border border-line bg-card p-6">
        <div class="inline-flex h-9 w-9 items-center justify-center rounded-[6px] bg-surface text-fg">
          <f.icon size={19} />
        </div>
        <h3 class="mt-4 text-[17px] font-semibold text-fg">{tr(f.t)}</h3>
        <p class="mt-2 text-sm text-muted leading-relaxed">{tr(f.d)}</p>
      </div>
    {/each}
  </div>
</section>

<!-- Capabilities -->
<section class="mx-auto max-w-6xl px-5 py-16 border-t border-line">
  <h2 class="text-2xl font-semibold text-fg mb-8">{tr('caps.title')}</h2>
  <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
    {#each caps as c}
      <div class="rounded-[10px] border border-line bg-card p-5">
        <div class="inline-flex h-8 w-8 items-center justify-center rounded-[6px] bg-surface text-fg">
          <c.icon size={17} />
        </div>
        <h3 class="mt-3 font-semibold text-[15px] text-fg">{tr(c.t)}</h3>
        <p class="mt-1.5 text-sm text-muted leading-relaxed">{tr(c.d)}</p>
      </div>
    {/each}
  </div>
</section>

<!-- Post-quantum security -->
<section class="mx-auto max-w-6xl px-5 py-16 border-t border-line">
  <div class="flex flex-wrap items-baseline justify-between gap-4">
    <div>
      <h2 class="text-2xl font-semibold text-fg">{tr('security.title')}</h2>
      <p class="mt-2 max-w-3xl text-muted leading-relaxed">{tr('security.desc')}</p>
    </div>
    <a href="#/docs/usage/security" class="text-sm text-fg font-medium hover:underline underline-offset-4">
      {tr('security.link')}
    </a>
  </div>
  <div class="mt-8 grid md:grid-cols-3 gap-5">
    {#each security as item}
      <div class="rounded-[10px] border border-line bg-card p-6">
        <div class="inline-flex h-8 w-8 items-center justify-center rounded-[6px] bg-surface text-fg">
          <item.icon size={17} />
        </div>
        <h3 class="mt-3 font-semibold text-[15px] text-fg">{tr(item.t)}</h3>
        <p class="mt-1.5 text-sm text-muted leading-relaxed">{tr(item.d)}</p>
      </div>
    {/each}
  </div>
</section>

<!-- Open stack -->
<section class="mx-auto max-w-6xl px-5 py-16 border-t border-line">
  <h2 class="text-2xl font-semibold text-fg">{tr('stack.title')}</h2>
  <p class="mt-2 text-muted">{tr('stack.desc')}</p>
  <div class="mt-8 grid sm:grid-cols-2 gap-4">
    {#each stack as s}
      <div class="flex items-start gap-3 rounded-[10px] border border-line bg-card p-4">
        <div class="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[6px] bg-surface text-fg">
          <s.icon size={17} />
        </div>
        <span class="text-sm text-fg leading-relaxed">{tr(s.k)}</span>
      </div>
    {/each}
  </div>
</section>

<!-- Sylvode family -->
<section class="mx-auto max-w-6xl px-5 py-16 border-t border-line">
  <div class="flex flex-wrap items-baseline justify-between gap-4">
    <div>
      <h2 class="text-2xl font-semibold text-fg">{tr('eco.title')}</h2>
      <p class="mt-2 max-w-3xl text-muted leading-relaxed">{tr('eco.desc')}</p>
    </div>
    <a
      href="https://sylvode.org"
      target="_blank"
      rel="noreferrer"
      class="inline-flex items-center gap-1.5 text-sm text-fg font-medium hover:underline underline-offset-4"
    >
      {tr('eco.link')} <ExternalLink size={14} />
    </a>
  </div>
  <div class="mt-8 grid sm:grid-cols-2 gap-4">
    {#each family as item}
      {#if item.current}
        <div class="rounded-[10px] border border-line-strong bg-selected/60 p-5">
          <div class="text-sm font-semibold text-fg">{item.name}</div>
          <p class="mt-1.5 text-sm text-muted leading-relaxed">{tr(item.k)}</p>
        </div>
      {:else}
        <a
          href={item.href}
          target="_blank"
          rel="noreferrer"
          class="group rounded-[10px] border border-line bg-card hover:border-line-strong p-5 transition-colors block"
        >
          <div class="flex items-center justify-between gap-2 text-sm font-semibold text-fg">
            <span>{item.name}</span>
            <ExternalLink size={14} class="text-muted group-hover:text-fg transition-colors" />
          </div>
          <p class="mt-1.5 text-sm text-muted leading-relaxed">{tr(item.k)}</p>
        </a>
      {/if}
    {/each}
  </div>
</section>
